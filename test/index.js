'use strict'

const { fork, spawn } = require('child_process')
const { once } = require('events')
const test = require('ava').default

const existsPID = require('..')

let proc
test.before(() => (proc = fork('', { detached: true })))
test.after.always(() => process.kill(proc.pid, 'SIGKILL'))

test('true', t => {
  t.true(existsPID(proc.pid))
})

test('false', async t => {
  const exited = spawn(process.execPath, ['-e', ''])
  await once(exited, 'exit')
  t.false(existsPID(exited.pid))
})
