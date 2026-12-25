#!/usr/bin/env node
import { scoreMessage } from './score.js';
import { checklist } from './checklist.js';

const text = process.argv.slice(2).join(' ') ||
  'Pay training fee via M-Pesa till today to secure job';
const result = scoreMessage(text);
console.log(JSON.stringify({ input: text, ...result, nextSteps: checklist(result) }, null, 2));
