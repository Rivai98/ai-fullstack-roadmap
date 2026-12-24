# -*- coding: utf-8 -*-
# Builds src/data/plan.json for the v4 plan (started 22 Dec 2026).
# - One spine course (Scrimba Fullstack, then Scrimba AI Engineer). No alternative sources. The modules follow
#   the phases Omar asked for (JS -> TS -> React -> backend -> AI), which is not Scrimba's own module order.
#   Lesson names and ranges were checked against scrimba.com on 22 Dec 2026.
# - One SMART goal per day, in English, with "Done when" checks (goal-setting theory).
# - Every lesson day starts with recall and ends with a rebuild from scratch (retrieval practice, generation).
# - Fridays: weekly retrieval test without AI + weekly review (spaced practice, progress principle).
# - Phases end on their checkpoint's Done-when list, not on a date. Dates are estimates only.
# - Study is the full-time job: every day is 8 working hours (DAY). Extra time is optional overtime.
# - Dr. Mostafa Saad's C++ and DSA courses get the rest of the 8 hours every day (about 4 h), not a lesson a day:
#   the lectures are about 2 hours long and one can take days. Progress there is ticked by topic (saad.py).
import json, re, datetime as dt
from units import PHASES
import saad as SAAD
from src import NOTES, REVIEWS, BRAG, JOBS

START = dt.date(2026, 12, 22)  # Tuesday
DAYN = ['الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
def dname(x): return f'{DAYN[x.weekday()]} {x.day} {MON[x.month-1]}'
def short(x): return f'{x.day} {MON[x.month-1]}'
def cap(s): return s[:1].upper() + s[1:]

# ---------- C++ and DSA with Dr. Mostafa Saad: a block of hours every day, progress by topic ----------
DAY = 480    # 8 working hours, every day
GOAL = 210   # the day's goal: recall 10 + Scrimba 150 + rebuild 45 + push 5
SOLO = 180   # Saturday: the Scrimba solo project
FRI = dict(test=45, review=20, english=30, apply=45)   # Friday's review tasks; catch-up takes what is left
def saad_min(deep, habit_min):
    """The courses get what is left of the 8 hours after the goal, the habits and (on Saturday) the solo project."""
    return DAY - GOAL - habit_min - (SOLO if deep else 0)
SAAD_FRI = 240
def hm(m):
    h, r = divmod(m, 60)
    return f'{h} h' + (f' {r}' if r else '')
def dsa_task(mins, est):
    t = hm(mins)
    return dict(ic='🧩', k='dsa', t=f'C++ and DSA with Dr. Mostafa Saad ({t})',
        goal=f'{t} of focused work on the course, from where you stopped. Depth before speed: one lecture can take several days.',
        s=[dict(t='Continue the current topic', cur=True, n=f'Watch in short parts. Pause and write every example yourself before he does. On the average estimate, this day falls in: {est}.'),
           dict(t='Homework before solutions', n='Solve each challenge alone first. Stuck for 30 minutes? Watch only that solution, close it, then solve it again from a blank file.'),
           dict(t='Tick what you finished', n='On the DSA page of the site, tick a lecture or a homework set only when it is really done.'),
           dict(t='Log your stopping point (5 min)', n='One line in Notes: the lecture and minute, or the homework and problem number, and what blocked you.', l=[['Notes', NOTES]])],
        dw=[f'{t} done with a timer and the phone away', 'Every challenge tried alone before its solution', 'Stopping point written in Notes'])

ENG = [
 'Speak 20 min with a voice AI: teach it today\'s lesson like it is a junior developer. Ask it to correct your grammar and pronunciation.',
 'Record yourself for 3 min answering "Tell me about yourself", then talk 15 min with a voice AI that asks follow-up questions.',
 'Explain today\'s hardest bug or challenge in 2 min (record it), then talk 15 min with a voice AI about it.',
 'Shadow 5 min of a tech talk on YouTube (repeat each sentence after the speaker), then talk 15 min with a voice AI about it.',
 'Do a 15 min mock interview with a voice AI on today\'s topic, then look up 5 tech words on YouGlish and say them out loud.',
]
LOG = 'Write 3 lines in Notes: what I learned, what confused me (set its review date to tomorrow), and the first step of the next session. Then tick today\'s goal.'
ROLES = 'Full Stack or Frontend (React) roles. Priority: Egypt, then the Gulf, then remote.'

def habit_min(daily_apply, gate): return 30 + (30 if daily_apply else 0) + (20 if gate else 0)
def habits(n_day, daily_apply, gate, phase_k):
    s = [dict(t='English (20 min)', n=ENG[n_day % len(ENG)], l=[['YouGlish', 'https://youglish.com/']])]
    if daily_apply:
        more = ' Add AI Full Stack and remote roles.' if phase_k in ('ai', 'rag', 'int') else ''
        s.append(dict(t='Apply (30 min)', n=f'2 quality applications with a tailored CV + follow-ups after 7 days. {ROLES}{more}', l=[['Jobs site', JOBS]]))
    if gate:
        s.append(dict(t='LinkedIn (20 min)', n='Post what you just finished, with a screenshot or the link.'))
    s.append(dict(t='Log (10 min)', n=LOG, l=[['Notes', NOTES], ['Brag doc', BRAG]]))
    mins = habit_min(daily_apply, gate)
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
        g = dict(ic='🎯', k='goal', t=f'{u["module"]}: {u["main"]} (≈3 h 30)', goal=goal, s=s, dw=dw)
        opt = optional(u)
        if opt: g['alt'] = opt
        return g, f'{u["module"]}: {u["main"]}'
    if u['type'] == 'build':
        s = [recall] + [dict(t=a, n=b) for a, b in u['steps']]
        if u['links']: s[-1]['l'] = u['links']
        s.append(dict(t='Push (5 min)', n='Commit with a clear message and update the README if something changed.'))
        return dict(ic='🛠️', k='goal', t=f'{u["title"]} (≈3 h 30)', goal=u['goal'], s=s, dw=u['dw']), u['title']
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
date, ui, wn = START, 0, 1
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
        learn=list(dict.fromkeys(topics)), done=done, dsaMin=max(d['tasks'][1]['mins'] for d in wd if d['kind'] == 'work' and not d['deep']),
        gate=('بوابة ' + gday['phname']) if gday else None, buffer=False,
        test='From memory: one line per lesson of the week, then rebuild the week\'s hardest challenge from a blank file. No AI.',
        start=week_start.isoformat(), end=end.isoformat(), range=f'{short(week_start)} – {short(end)}', gdate=(gday or wd[-1])['date']))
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
         dict(k='dsa', mins=SAAD_FRI),  # filled in after the walk
         dict(ic='🔄', k='review', t='Weekly review (20 min)', s=[dict(t='Answer 4 questions in Weekly Reviews', n='What worked? What stopped me? What did I finish? What will I change next week?', l=[['Weekly Reviews', REVIEWS]]),
              dict(t='Plan next week (if-then)', n='Write when and where you will study each day: "At [time], at [place], I open Scrimba." Plus one plan for your biggest blocker: "If [blocker], then I [action]."')]),
         dict(ic='📚', k='catch', t=f'Catch up ({hm(DAY - sum(FRI.values()) - SAAD_FRI)})', s=[dict(t='Finish what is open', n='Any goal not ticked yet' + ((', then keep going on your open solo project: ' + ', '.join(pending) + '.') if pending else '.') + ' Nothing open? Redo the test challenge you found hardest, or review your Notes marked for today.', l=[['Notes', NOTES]])]),
         dict(ic='🗣️', k='english', t='English with a person (30 min)', s=[dict(t='Conversation', n='30 min on HelloTalk, Tandem or with a tutor. Can\'t find anyone? 30 min with a voice AI and record yourself.', l=[['HelloTalk', 'https://www.hellotalk.com/'], ['Tandem', 'https://www.tandem.net/']])]),
         dict(ic='📨', k='apply', t='Apply (45 min)', s=[dict(t='Applications', n=f'Follow up on old applications, then 2 quality applications. {ROLES}{apply_more}', l=[['Jobs site', JOBS]])]),
        ]
        days.append(dict(base, kind='light', gate=False, deep=False, ph=ph, phname=PHN[ph][0], topic=f'Weekly review {wn}', title=f'اليوم {i} · مراجعة الأسبوع {wn}', tasks=tasks))
        close_week(date)
    else:
        deep = date.weekday() == 5
        p, u = seq[ui]
        g, topic = goal_task(u, ui == 0)
        if u.get('solo'): pending.append(u['solo'])
        gate_day = u['type'] == 'gate'
        apply_today = ui > react_gate and not deep   # Saturday is the project day: no applying
        tasks = [g, dict(k='dsa', mins=saad_min(deep, habit_min(apply_today, gate_day)))]  # filled in after the walk, when the topic estimates are known
        if deep:
            if pending:
                sp = pending.pop(0)
                tasks.append(dict(ic='🛠️', k='build', t=f'Solo project: {sp} ({hm(SOLO)})', s=[dict(t=f'Finish the Scrimba solo project «{sp}»', n='Build it from the requirements on Scrimba. No AI. Deploy it and push it to GitHub.' + (f' Still open after this one: {", ".join(pending)}.' if pending else ''))],
                                  dw=['It meets the requirements listed on Scrimba', 'Deployed with a link and pushed to GitHub']))
            else:
                tasks.append(dict(ic='🛠️', k='build', t=f'Solo practice ({hm(SOLO)})', s=[dict(t='Build something alone', n=p['solo'])]))
        tasks.append(habits(i, apply_today, gate_day, p['k']))
        days.append(dict(base, kind='work', gate=u['type'] == 'gate', deep=deep, ph=p['k'], phname=p['name'], topic=topic,
                         title=f'اليوم {i} · {topic}', tasks=tasks))
        ui += 1
    date += dt.timedelta(days=1)

# ---------- Dr. Mostafa Saad's courses: average days per topic, from the daily hours above ----------
slots = [(d['i'], d['tasks'][1]['mins']) for d in days]   # (plan day, minutes of the block)
AFTER = 240                                    # after the plan: 4 h a day
topics, si, left = [], 0, 0.0                                                     # left = minutes still free in slots[si]
est_of = {}
for ti, t in enumerate(SAAD.TOPICS):
    need = SAAD.hours(t) * 60
    first, ndays, extra = None, 0.0, 0.0
    while need > 1e-6:
        if si < len(slots):
            if left <= 0: left = slots[si][1]
            if first is None: first = slots[si][0]
            use = min(left, need); need -= use; left -= use; ndays += use / slots[si][1]
            est_of.setdefault(slots[si][0], ti)
            last = slots[si][0]
            if left <= 1e-6: si += 1; left = 0
        else:
            extra += need / AFTER; need = 0
    inplan = extra == 0
    topics.append(dict(c=t['c'], name=t['name'], url=t['url'], hours=round(SAAD.hours(t), 1), days=max(1, round(ndays + extra)),
        first=first, last=last if first is not None else None, after=not inplan, partly=(first is not None and not inplan),
        items=[dict(kind='lec' if it['kind'] == 'qa' else it['kind'], t=it['t'], **({'u': it['u']} if it.get('u') else {})) for it in t['items']]))
for d in days:
    ti = est_of.get(d['i'], len(topics) - 1)
    d['tasks'][1] = dsa_task(d['tasks'][1]['mins'], topics[ti]['name'])
saad_hours = round(sum(t['hours'] for t in topics))
plan_hours = round(sum(m for _, m in slots) / 60)
# Phase summaries: estimated dates + 1 buffer week per phase (planning fallacy)
phase_list = []
for p in PHASES:
    pd = [d for d in days if d['ph'] == p['k'] and d['kind'] == 'work']
    gate = next(d for d in pd if d['gate'])
    phase_list.append(dict(k=p['k'], name=p['name'], c=p['c'], about=p['about'], first=pd[0]['i'], gateDay=gate['i'], goals=len(pd),
                           est=gate['date'], estBuffer=(dt.date.fromisoformat(gate['date']) + dt.timedelta(days=7 * (len(phase_list) + 1))).isoformat(),
                           gate=gate['tasks'][0]['goal'], dw=gate['tasks'][0]['dw']))
plan = dict(version=4, start=START.isoformat(), end=days[-1]['date'], total=len(days), phases=PHN, phaseList=phase_list,
            weeks=weeks, days=days,
            saad=dict(blocks=dict(day=saad_min(False, habit_min(False, False)), dayApply=saad_min(False, habit_min(True, False)), sat=saad_min(True, habit_min(False, False)), fri=SAAD_FRI), dayHours=DAY // 60, hours=saad_hours, planHours=plan_hours, topics=topics))
json.dump(plan, open('../src/data/plan.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(len(days), 'days,', len(weeks), 'weeks, ends', days[-1]['date'], '| goals', len(seq), '| Saad hours', saad_hours, 'of which in plan', plan_hours)
for t in topics: print(f"{t['name'][:44]:>44}  {t['hours']:>5} h  {t['days']:>3} days  day {t['first']}–{t['last']}" + ('  (after the plan)' if t['after'] else ''))
for p in phase_list: print(f"{p['name']:>22}  day {p['first']:>3}–{p['gateDay']:>3}  est {p['est']}  (+buffer {p['estBuffer']})")
