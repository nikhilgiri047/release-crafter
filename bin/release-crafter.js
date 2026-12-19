#!/usr/bin/env node
'use strict';

const { cli } = require('../src/index.js');

cli(process.argv.slice(2));
