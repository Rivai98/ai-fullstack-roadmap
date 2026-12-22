# -*- coding: utf-8 -*-
# Builds src/data/plan.json for the v4 plan (started 22 Dec 2026).
# - One spine course (Scrimba Fullstack, then Scrimba AI Engineer). No alternative sources. The modules follow
#   the phases Omar asked for (JS -> TS -> React -> backend -> AI), which is not Scrimba's own module order.
#   Lesson names and ranges were checked against scrimba.com on 22 Dec 2026.
# - One SMART goal per day, in English, with "Done when" checks (goal-setting theory).
# - Every lesson day starts with recall and ends with a rebuild from scratch (retrieval practice, generation).
# - Fridays: weekly retrieval test without AI + weekly review (spaced practice, progress principle).
# - Phases end on their checkpoint's Done-when list, not on a date. Dates are estimates only.
# - DSA continues from C++ lesson 10 (2D Arrays Practice) with Dr. Mostafa Saad.
import json, re, datetime as dt
from units import PHASES
import dsa as DSA
from weeks import WEEKS as OLD
from src import NOTES, REVIEWS, BRAG, JOBS

START = dt.date(2026, 12, 22)  # Tuesday
DAYN = ['الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
def dname(x): return f'{DAYN[x.weekday()]} {x.day} {MON[x.month-1]}'
def short(x): return f'{x.day} {MON[x.month-1]}'
def cap(s): return s[:1].upper() + s[1:]

# ---------- DSA: course steps from lesson 10, a practice day after every 3 steps ----------
def en(t):
    t = re.sub(r'^واجب ', 'Homework: ', t); t = re.sub(r'^حلول ', 'Solutions: ', t); t = re.sub(r'^حل ', 'Solution: ', t)
    t = re.sub(r'^مشروع ', 'Project: ', t)
    t = t.replace(' + واجب ', ' + Homework ').replace('(كمّل)', '(finish)').replace('مراجعة + ', 'Review + ').replace('مراجعة الأسبوع', 'Review of the week')
    t = t.replace('مناقشة الواجبات (اختياري)', 'Homework discussion (optional)').replace('مسايل مختلطة', 'Mixed problems')
    return t
def en_topic(t):
    return (t.replace('مراجعة', 'Review').replace('مشروع', 'Project').replace('آخر C++ + بداية DSA', 'End of C++ + start of DSA')
             .replace('مسايل مختلطة', 'Mixed problems'))
STEPS = [(en_topic(w['topic']), x) for w in DSA.W for x in w['days']]
STEPS = [s for s in STEPS if not s[1][0].startswith('مراجعة Arrays') and 'بعد الخطة' not in s[1][0]]
used = {x[3][1] for _, x in STEPS if x[3]}
POOL = []
for w in OLD:
    for name, slug in w['probs']:
        u = 'https://leetcode.com/problems/' + slug + '/'
        if u not in used and u not in [p[1] for p in POOL]: POOL.append((name, u))

def lab(x):
    t = x.replace('كورس C++ (مصطفى سعد)', 'C++ course').replace('كورس DSA (مصطفى سعد)', 'DSA course')
    t = t.replace('حلول المشروع', 'Project solutions').replace('الحلول', 'Solutions').replace('حلول', 'Solutions').replace('الحل', 'Solution').replace('حل ', 'Solution ')
    return t

def dsa_task(slot, deep):
    topic, (title, _d, links, prob) = slot
    mins = '1 h' if deep else '45 min'
    t = en(title)
    if t == 'Practice':
        s = [dict(t='Finish open homework (25 min)', n='Any homework from the last 3 lessons that you did not finish.'),
             dict(t=f'Solve: {prob[0]}', n='No hints for the first 20 minutes. Then check the solution and write in Notes what you missed.', l=[[prob[0], prob[1]]])]
        return dict(ic='🧩', k='dsa', t=f'DSA practice ({mins})', s=s, dw=['Solved or understood the problem', 'One line in Notes about the idea'])
    kind = 'hw' if t.startswith(('Homework', 'Project')) else 'sol' if t.startswith('Solution') else 'lesson'
    if kind == 'lesson':
        topic = topic
        s = [dict(t=f'C++ course: {t}', n='Code along. Pause and write each example yourself before he does.', l=[[lab(x[0]), x[1]] for x in links])]
        dw = ['The lesson\'s main code written by you', 'You can explain the idea in one sentence']
    elif kind == 'hw':
        links = [[lab(x[0]), x[1]] for x in links]
        s = [dict(t=f'C++ course: {t}', n='Solve every problem yourself first. Stuck more than 20 minutes on one? Then watch its solution.', l=[list(x) for x in links])]
        dw = ['Every problem tried by yourself first']
    else:
        links = [[lab(x[0]), x[1]] for x in links]
        s = [dict(t=f'C++ course: {t}', n='Watch only the solutions of the problems you could not solve, then re-solve them from scratch.', l=[list(x) for x in links])]
        dw = ['Every problem you missed is re-solved from scratch']
    if prob: s.append(dict(t=f'Extra if time is left: {prob[0]}', l=[[prob[0], prob[1]]]))
    return dict(ic='🧩', k='dsa', t=f'DSA: {t} ({mins})', s=s, dw=dw)

ENG = [
 'Speak 20 min with a voice AI: teach it today\'s lesson like it is a junior developer. Ask it to correct your grammar and pronunciation.',
 'Record yourself for 3 min answering "Tell me about yourself", then talk 15 min with a voice AI that asks follow-up questions.',
 'Explain today\'s hardest bug or challenge in 2 min (record it), then talk 15 min with a voice AI about it.',
 'Shadow 5 min of a tech talk on YouTube (repeat each sentence after the speaker), then talk 15 min with a voice AI about it.',
 'Do a 15 min mock interview with a voice AI on today\'s topic, then look up 5 tech words on YouGlish and say them out loud.',
]
LOG = 'Write 3 lines in Notes: what I learned, what confused me (set its review date to tomorrow), and the first step of the next session. Then tick today\'s goal.'
ROLES = 'Full Stack or Frontend (React) roles. Priority: Egypt, then the Gulf, then remote.'

def habits(n_day, daily_apply, gate, phase_k):
    s = [dict(t='English (20 min)', n=ENG[n_day % len(ENG)], l=[['YouGlish', 'https://youglish.com/']])]
    if daily_apply:
        more = ' Add AI Full Stack and remote roles.' if phase_k in ('ai', 'rag', 'int') else ''
        s.append(dict(t='Apply (30 min)', n=f'2 quality applications with a tailored CV + follow-ups after 7 days. {ROLES}{more}', l=[['Jobs site', JOBS]]))
    if gate:
        s.append(dict(t='LinkedIn (20 min)', n='Post what you just finished, with a screenshot or the link.'))
    s.append(dict(t='Log (10 min)', n=LOG, l=[['Notes', NOTES], ['Brag doc', BRAG]]))
    mins = 30 + (30 if daily_apply else 0) + (20 if gate else 0)
    return dict(ic='🔁', k='habit', t=f'Daily habits (≈{mins} min)', s=s)

# ---------- optional sources: only for when a lesson is unclear (never required) ----------
OPT = json.load(open('optional_sources.json', encoding='utf8'))
DOCS = [  # (module starts with, [label, url]) fallbacks from the official docs
 ('Essential JavaScript', ['javascript.info', 'https://javascript.info/']), ('Essential JavaScript', ['MDN: JavaScript Guide', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide']),
 ('Responsive Design', ['web.dev: Responsive design', 'https://web.dev/learn/design']), ('Responsive Design', ['MDN: CSS layout', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout']),
 ('Accessible Development', ['MDN: Accessibility', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility']),
 ('APIs & Async JS', ['MDN: Using Fetch', 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch']), ('APIs & Async JS', ['javascript.info: Promises, async/await', 'https://javascript.info/async']),
 ('TypeScript in React', ['react.dev: Using TypeScript', 'https://react.dev/learn/typescript']),
 ('TypeScript', ['TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html']),
 ('UI Design', ['web.dev: Learn Design', 'https://web.dev/learn/design']),
 ('React Fundamentals', ['react.dev: Learn', 'https://react.dev/learn']),
 ('Testing', ['Vitest guide', 'https://vitest.dev/guide/']), ('Testing', ['Testing Library: React', 'https://testing-library.com/docs/react-testing-library/intro/']),
 ('Advanced React: Persistence', ['Supabase docs: JavaScript', 'https://supabase.com/docs/reference/javascript/introduction']),
 ('Advanced React: Authentication', ['Supabase docs: Auth', 'https://supabase.com/docs/guides/auth']),
 ('Advanced React', ['react.dev: Reference', 'https://react.dev/reference/react']),
 ('React Router', ['React Router docs', 'https://reactrouter.com/']),
 ('Node.js', ['Node.js: Learn', 'https://nodejs.org/en/learn']),
 ('Databases', ['SQLBolt', 'https://sqlbolt.com/']), ('Databases', ['PostgreSQL tutorial', 'https://www.postgresql.org/docs/current/tutorial.html']),
 ('Express.js', ['Express guide', 'https://expressjs.com/en/guide/routing.html']),
 ('Next.js', ['Next.js: Learn', 'https://nextjs.org/learn']),
 ('AI Engineer Path: Model Context Protocol', ['MCP docs', 'https://modelcontextprotocol.io/']),
 ('AI Engineer Path: Vercel AI SDK', ['AI SDK docs', 'https://ai-sdk.dev/docs']),
 ('AI Engineer Path: Deployment', ['Render docs', 'https://render.com/docs']),
 ('AI Engineer Path: Agents', ['OpenAI docs: Function calling', 'https://platform.openai.com/docs/guides/function-calling']),
 ('AI Engineering: RAG', ['OpenAI docs: Embeddings', 'https://platform.openai.com/docs/guides/embeddings']),
 ('AI Engineering: AI Agents', ['OpenAI docs: Function calling', 'https://platform.openai.com/docs/guides/function-calling']),
 ('AI Engineer Path: Context Engineering', ['AI SDK docs', 'https://ai-sdk.dev/docs']),
 ('AI Engineering', ['OpenAI docs: Text generation', 'https://platform.openai.com/docs/guides/text']),
]
def opt_label(x):
    x = re.sub(r'^Angela Yu قسم (\d+)$', r'Angela Yu bootcamp, section \1', x)
    x = re.sub(r'^Maximilian \(Node\) قسم (\d+)$', r'Maximilian Node.js, section \1', x)
    x = re.sub(r'^يحيى العربي React 19 قسم (\d+)$', r'Yahya El-Araby React 19 (in Arabic), section \1', x)
    x = re.sub(r'^Next\.js \(Udemy\) قسم (\d+)$', r'Next.js Udemy course, section \1', x)
    return x.replace('مازن (AI Engineering)', 'Mazen AI Engineering (in Arabic)')
def optional(u):
    key = ('ai' if 'ai-engineer' in u['url'] else 'fs') + ':' + u['url'].rsplit('~', 1)[1]
    out = []
    for lab, url, note in OPT.get(key, []):
        if 'scrimba.com' in url: continue
        lab = opt_label(lab)
        note = re.sub(r' د\)', ' min)', note or '')
        if re.search('[\u0600-\u06FF]', lab) or lab in [x[0] for x in out]: continue
        if note and not re.search('[\u0600-\u06FF]', note): lab += ': ' + note
        out.append([lab, url])
    for start, link in DOCS:
        if len(out) >= 3: break
        if u['module'].startswith(start) and link[1] not in [x[1] for x in out]: out.append(link)
    return out[:3]

def goal_task(u, first):
    recall = dict(t='Recall (10 min)', n=('Close everything. Write from memory what you know about variables, functions, arrays, objects and the DOM. Then check.' if first else
                  'Close everything. Write the 3 key ideas of your last session from memory, then check your Notes. Anything you missed goes into Notes for review.'))
    if u['type'] == 'scrimba':
        rng = f'«{u["a"]}» → «{u["b"]}»' if u['b'] else f'«{u["a"]}»'
        frm = f'from «{u["a"]}» to «{u["b"]}»' if u['b'] else f'from «{u["a"]}»'
        if u.get('solo'):
            goal = f'Finish Scrimba {u["module"]} {frm}, solving every challenge before the solution, then start the solo project «{u["solo"]}» without AI.'
            last = dict(t=f'Solo project: {u["solo"]} (45 min)', n='Read the requirements, set up the files and build the first feature. No video, no AI. You finish it in Saturday\'s solo block.')
            dw = ['Every challenge tried before the solution', f'Solo project «{u["solo"]}» started and pushed to GitHub']
        else:
            goal = f'Finish Scrimba {u["module"]} {frm}, solving every challenge before the solution, then rebuild {u["main"]} from a blank file in 45 min without AI.'
            last = dict(t='Rebuild (45 min)', n=f'Rebuild {u["main"]} from a blank file. No video, no AI. Compare with the solution only at the end.')
            dw = ['Every challenge tried before the solution', f'{cap(u["main"])} rebuilt from scratch without AI', 'Pushed to GitHub']
        s = [recall,
             dict(t=f'Scrimba (≈2.5 h): {rng}', n='Pause at every challenge and solve it before watching the solution. Stuck 15 min? Re-watch the explanation, not the answer.', l=[['Open on Scrimba', u['url']]]),
             last]
        if u.get('extra'):
            et, en_, el = u['extra']
            s.append(dict(t=et, n=en_, l=[el]))
            dw.append('Git section finished and one pull request merged')
        s.append(dict(t='Push (5 min)', n='Commit to GitHub with a clear message (repo: scrimba-practice).'))
        g = dict(ic='🎯', k='goal', t=f'{u["module"]}: {u["main"]} (≈3 h 15)', goal=goal, s=s, dw=dw)
        opt = optional(u)
        if opt: g['alt'] = opt
        return g, f'{u["module"]}: {u["main"]}'
    if u['type'] == 'build':
        s = [recall] + [dict(t=a, n=b) for a, b in u['steps']]
        if u['links']: s[-1]['l'] = u['links']
        s.append(dict(t='Push (5 min)', n='Commit with a clear message and update the README if something changed.'))
        return dict(ic='🛠️', k='goal', t=f'{u["title"]} (≈3 h 15)', goal=u['goal'], s=s, dw=u['dw']), u['title']
    s = [dict(t='Rules', n='No AI and no videos. Official docs (MDN, React, Node) are allowed. One sitting.'),
         dict(t='Build (≤ 3 h)', n='Start from a blank folder and set a 3-hour timer. Build what the goal above says.', l=u['links'] or None),
         dict(t='Check (15 min)', n='Go through every Done-when box. Anything missing becomes your next session\'s first step. The next phase opens only when every box is ticked.')]
    s = [x if x.get('l') else {k: v for k, v in x.items() if k != 'l'} for x in s]
    return dict(ic='🚪', k='goal', t=f'{u["title"]} (≤ 3 h, no AI)', goal=u['goal'], s=s, dw=u['dw']), u['title']

# ---------- walk the calendar ----------
seq = [(p, u) for p in PHASES for u in p['units']]
react_gate = max(i for i, (p, u) in enumerate(seq) if p['k'] == 'react')  # daily applying starts after this
days, weeks, wk_units = [], [], []
pending = []  # Scrimba solo projects started but not finished yet
date, ui, slot_i, step_i, prob_i, wn = START, 0, 0, 0, 0, 1
week_start = START
PHN = {p['k']: [p['name'], p['c']] for p in PHASES}

def close_week(end):
    global wn, week_start, wk_units
    wd = [d for d in days if d['w'] == wn]
    phs = list(dict.fromkeys(d['ph'] for d in wd))
    gday = next((d for d in wd if d['gate']), None)
    topics = [d['topic'] for d in wd if d['kind'] != 'light']
    done = ['All goals of the week ticked', 'Friday test done without AI', 'Weekly Review written']
    if gday: done = gday['tasks'][0]['dw'] + done
    weeks.append(dict(n=wn, ph=phs[-1], phase=' ← '.join(PHN[k][0] for k in phs), title=' + '.join(dict.fromkeys(t.split(':')[0] for t in topics)) or 'مراجعة',
        product=' · '.join(topics[:2]) + (' …' if len(topics) > 2 else ''), goal=next(p['about'] for p in PHASES if p['k'] == phs[-1]),
        learn=list(dict.fromkeys(topics)), done=done, dsa=' ← '.join(dict.fromkeys(t['dsa_topic'] for t in wd if t.get('dsa_topic'))) or '—',
        gate=('بوابة ' + gday['phname']) if gday else None, buffer=False,
        test='From memory: one line per lesson of the week, then rebuild the week\'s hardest challenge from a blank file. No AI.',
        start=week_start.isoformat(), end=end.isoformat(), range=f'{short(week_start)} – {short(end)}', gdate=(gday or wd[-1])['date'],
        probs=[x['l'][0] for d in wd for t in d['tasks'] if t['k'] == 'dsa' for x in t['s'] if x.get('l') and ('leetcode' in x['l'][0][1] or 'codeforces' in x['l'][0][1])]))
    wn += 1; week_start = end + dt.timedelta(days=1)

while ui < len(seq) or (days and days[-1]['kind'] != 'light'):
    i = len(days) + 1
    base = dict(i=i, date=date.isoformat(), w=wn, dn=dname(date))
    if date.weekday() == 4 or ui >= len(seq):  # Friday (or the day after the last goal): light review day
        ph = days[-1]['ph']
        wd = [d for d in days if d['w'] == wn and d['kind'] != 'light']
        apply_more = ' And write this week\'s LinkedIn post: one thing you learned or built.' if any(p['k'] == ph for p in PHASES[3:]) else ''
        tasks = [
         dict(ic='🧪', k='goal', t='Weekly test without AI (45 min)', goal='From memory, write one line for each goal of this week, then rebuild the week\'s hardest challenge from a blank file. No AI, no videos.',
              s=[dict(t='Write (15 min)', n='One line per goal: ' + ' | '.join(d['topic'] for d in wd) if wd else 'One line per lesson.'),
                 dict(t='Rebuild (30 min)', n='Pick the challenge that was hardest this week and rebuild it from a blank file.')],
              dw=['A line for every goal, from memory', 'The hardest challenge rebuilt without help']),
         dict(ic='🔄', k='review', t='Weekly review (20 min)', s=[dict(t='Answer 4 questions in Weekly Reviews', n='What worked? What stopped me? What did I finish? What will I change next week?', l=[['Weekly Reviews', REVIEWS]]),
              dict(t='Plan next week (if-then)', n='Write when and where you will study each day: "At [time], at [place], I open Scrimba." Plus one plan for your biggest blocker: "If [blocker], then I [action]."')]),
         dict(ic='📚', k='catch', t='Catch up (1 h)', s=[dict(t='Finish what is open', n='Any goal not ticked yet' + ((', then keep going on your open solo project: ' + ', '.join(pending) + '.') if pending else '.') + ' Nothing open? Redo the test challenge you found hardest, or review your Notes marked for today.', l=[['Notes', NOTES]])]),
         dict(ic='🗣️', k='english', t='English with a person (30 min)', s=[dict(t='Conversation', n='30 min on HelloTalk, Tandem or with a tutor. Can\'t find anyone? 30 min with a voice AI and record yourself.', l=[['HelloTalk', 'https://www.hellotalk.com/'], ['Tandem', 'https://www.tandem.net/']])]),
         dict(ic='📨', k='apply', t='Apply (45 min)', s=[dict(t='Applications', n=f'Follow up on old applications, then 2 quality applications. {ROLES}{apply_more}', l=[['Jobs site', JOBS]])]),
        ]
        days.append(dict(base, kind='light', gate=False, deep=False, ph=ph, phname=PHN[ph][0], topic=f'Weekly review {wn}', title=f'اليوم {i} · مراجعة الأسبوع {wn}', tasks=tasks))
        close_week(date)
    else:
        deep = date.weekday() == 5
        p, u = seq[ui]
        g, topic = goal_task(u, ui == 0)
        # DSA slot
        if slot_i % 4 == 3:
            prob = POOL[prob_i % len(POOL)]; prob_i += 1
            slot = (STEPS[step_i - 1][0], ('Practice', '', [], prob))
        else:
            slot = STEPS[step_i]; step_i += 1
        slot_i += 1
        if u.get('solo'): pending.append(u['solo'])
        tasks = [g, dsa_task(slot, deep)]
        if deep:
            if pending:
                sp = pending.pop(0)
                tasks.append(dict(ic='🛠️', k='build', t=f'Solo project: {sp} (2 h)', s=[dict(t=f'Finish the Scrimba solo project «{sp}»', n='Build it from the requirements on Scrimba. No AI. Deploy it and push it to GitHub.' + (f' Still open after this one: {", ".join(pending)}.' if pending else ''))],
                                  dw=['It meets the requirements listed on Scrimba', 'Deployed with a link and pushed to GitHub']))
            else:
                tasks.append(dict(ic='🛠️', k='build', t='Solo practice (2 h)', s=[dict(t='Build something alone', n=p['solo'])]))
        tasks.append(habits(i, ui > react_gate, u['type'] == 'gate', p['k']))
        days.append(dict(base, kind='work', gate=u['type'] == 'gate', deep=deep, ph=p['k'], phname=p['name'], topic=topic, dsa_topic=slot[0],
                         title=f'اليوم {i} · {topic}', tasks=tasks))
        ui += 1
    date += dt.timedelta(days=1)

for d in days: d.pop('dsa_topic', None)
# Phase summaries: estimated dates + 1 buffer week per phase (planning fallacy)
phase_list = []
for p in PHASES:
    pd = [d for d in days if d['ph'] == p['k'] and d['kind'] == 'work']
    gate = next(d for d in pd if d['gate'])
    phase_list.append(dict(k=p['k'], name=p['name'], c=p['c'], about=p['about'], first=pd[0]['i'], gateDay=gate['i'], goals=len(pd),
                           est=gate['date'], estBuffer=(dt.date.fromisoformat(gate['date']) + dt.timedelta(days=7 * (len(phase_list) + 1))).isoformat(),
                           gate=gate['tasks'][0]['goal'], dw=gate['tasks'][0]['dw']))
nprobs = len({x['l'][0][1] for d in days for t in d['tasks'] if t['k'] == 'dsa' for x in t['s'] if x.get('l') and ('leetcode' in x['l'][0][1] or 'codeforces' in x['l'][0][1])})
plan = dict(version=4, start=START.isoformat(), end=days[-1]['date'], total=len(days), phases=PHN, phaseList=phase_list,
            weeks=weeks, days=days, dsaProblems=nprobs)
json.dump(plan, open('../src/data/plan.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(len(days), 'days,', len(weeks), 'weeks, ends', days[-1]['date'], '| goals', len(seq), '| DSA steps used', step_i, 'of', len(STEPS), '| problems', nprobs)
for p in phase_list: print(f"{p['name']:>22}  day {p['first']:>3}–{p['gateDay']:>3}  est {p['est']}  (+buffer {p['estBuffer']})")
