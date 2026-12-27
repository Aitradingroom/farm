import json,os,urllib.request,base64,wave,time
K=os.environ.get('GEMINI_API_KEY','');J=json.load(open('job.json'));os.makedirs('out',exist_ok=True);log=[]
if not K: open('out/log.txt','w').write('no key: add the secret GEMINI_API_KEY'); raise SystemExit(0)
for q in J['jobs']:
    for m in [x for x in q.get('models',J['models']) for _ in range(J.get('tries',1))]:
        b={'contents':[{'parts':[{'text':q.get('style',J['style']).replace('{language}',q['language'])+'\n\n'+q['text']}]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':q.get('voice',J['voice'])}}}}}
        try:
            r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',json.dumps(b).encode(),{'content-type':'application/json','x-goog-api-key':K}); d=json.load(urllib.request.urlopen(r,timeout=180)); a=base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            w=wave.open(f"out/{q['id']}.wav",'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(a); w.close(); log.append(f"{q['id']} {m} {len(a)/48000:.1f}s"); break
        except urllib.error.HTTPError as e: log.append(f"{q['id']} {m} {e.code} {e.read()[-700:]!r}"); time.sleep(65)
        except Exception as e: log.append(f"{q['id']} {m} {str(e)[:120]}")
    time.sleep(22)
open('out/log.txt','w').write('\n'.join(log)); print('\n'.join(log))
