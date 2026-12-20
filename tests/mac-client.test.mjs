import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareOriginalClient } from '../src/mac-client.mjs';
import { launchArguments } from '../src/platform.mjs';

test('original Mac app keeps its own profile, a canceled restart never requests quit',async()=>{
  assert.deepEqual(launchArguments(4111,null),['--remote-debugging-address=127.0.0.1','--remote-debugging-port=4111']);
  assert.ok(launchArguments(4111,'/tmp/example').includes('--user-data-dir=/tmp/example'));
  let reads=0;
  const inspect=async(executable,pid)=>{assert.equal(pid,undefined);reads++;return 123};
  assert.equal(await prepareOriginalClient('fake',async running=>!running,{inspect}),false);
  assert.equal(reads,1);
});

test('normal quit is bound to the verified pid and must finish before relaunch',async()=>{
  for(const [sequence,success] of [[[80,80,80,0],true],[[80,80,80,80],false],[[80,80,81],false],[[0,80],false],[[0,0],true]]){
    const calls=[];
    const inspect=async(file,pid)=>{assert.equal(file,'verified');calls.push(pid);return sequence[calls.length-1]};
    const op=prepareOriginalClient('verified',async running=>{assert.equal(running,Boolean(sequence[0]));return true},{inspect,wait:async()=>{},attempts:2});
    if(success)assert.equal(await op,true);
    else await assert.rejects(op);
    assert.deepEqual(calls.filter(Boolean),sequence[0]?[80]:[]);
  }
});
