#!/usr/bin/env node

var newNote = {
  content: process.argv[2],
  id: Date.now(),
};

console.log(newNote);
