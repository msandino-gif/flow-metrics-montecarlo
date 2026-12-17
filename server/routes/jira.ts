import { Router } from 'express';
import {
  CredentialsError,
  parseCredentials,
  parseTeamName,
  sanitizeErrorMessage,
} from '../../shared/index.js';
import {
  fetchAssignedTeams,
  fetchTeamIssues,
  testConnection,
} from '../jira/service.js';

export const jiraRouter = Router();

function handleRouteError(res: import('express').Response, err: unknown): void {
  if (err instanceof CredentialsError) {
    res.status(400).json({ error: err.message });
    return;
  }
  res.status(502).json({ error: sanitizeErrorMessage(err) });
}

jiraRouter.post('/test', async (req, res) => {
  try {
    const creds = parseCredentials(req.body);
    const result = await testConnection(creds);
    res.json(result);
  } catch (err) {
    handleRouteError(res, err);
  }
});

jiraRouter.post('/teams', async (req, res) => {
  try {
    const creds = parseCredentials(req.body);
    const teams = await fetchAssignedTeams(creds);
    res.json({ teams });
  } catch (err) {
    handleRouteError(res, err);
  }
});

jiraRouter.post('/issues', async (req, res) => {
  try {
    const creds = parseCredentials(req.body);
    const team = parseTeamName(req.body.team);
    const issues = await fetchTeamIssues(creds, team);
    res.json({ issues });
  } catch (err) {
    handleRouteError(res, err);
  }
});
