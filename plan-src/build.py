# -*- coding: utf-8 -*-
# Builds src/data/plan.json for the 26-week plan (24 content weeks + 2 buffer weeks).
# Week = Saturday (deep day) → Thursday (work days) → Friday (light review day).
import json, datetime as dt
from steps import task_steps
from src import *
from weeks26 import WEEKS
import dsa as DSA18
from weeks import WEEKS as OLD
START = dt.date(2026, 12, 5)  # Saturday
DAYN = ['الاتنين','التلات','الأربع','الخميس','الجمعة','السبت','الأحد']  # python weekday 0=Mon
MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
PH = {'p0':['الرجوع + TypeScript','var(--prep)'],'p1':['الباك إند','var(--p1)'],'p2':['React + Full-Stack','var(--p2)'],
      'p3':['AI Engineering','var(--p3)'],'p5':['Python + RAG','var(--buf)'],'p4':['System Design + انترفيو','var(--int)']}
def dname(x): return f'{DAYN[x.weekday()]} {x.day} {MON[x.month-1]}'
def short(x): return f'{x.day} {MON[x.month-1]}'
YOUGLISH = 'https://youglish.com/'

# ---- DSA: the 18-week course sequence (108 steps) spread over the 24 content weeks.
# After every 3 course steps comes a practice day, so 108 steps + 36 practice days = 144 days.
steps = [(w['topic'], x) for w in DSA18.W for x in w['days']]
used = {x[3][1] for _, x in steps if x[3]}
pool = []
for w in OLD:
    for name, slug in w['probs']:
        u = 'https://leetcode.com/problems/' + slug + '/'
        if u not in used and u not in [p[1] for p in pool]: pool.append((name, u))
slots, si, pi = [], 0, 0
for k in range(144):
    if k % 4 == 3:
        topic = slots[-1][0]
        prob = pool[pi % len(pool)] if pool else None; pi += 1
        slots.append((topic, ('تمرين', 'يوم تمرين: كمّل أي واجب فاضل من الدروس اللي فاتت، وبعدها حل المسألة دي من غير ما تبص على الحل.', [], prob)))
    else:
        slots.append(steps[si]); si += 1
assert si == 108

ENG = ['محادثة صوتية 15 د مع AI (ChatGPT أو Claude): خليه يعملك انترفيو قصير ويصحّح غلطك. وبعدها سجّل نفسك 5 دقايق بتلخّص الأسبوع اللي فات.',
       'اشرح درس النهارده بالإنجليزي في دقيقتين وسجّل نفسك، وبعدها 15 د محادثة صوتية مع AI عن نفس الموضوع.',
       'جاوب سؤال انترفيو واحد بصوتك (Tell me about yourself، أو اشرح ShipOps) وسجّل نفسك، وبعدها 15 د محادثة صوتية مع AI.',
       'اكتب الـcommit messages والـREADME بتاع النهارده بالإنجليزي، وشوف نطق 5 كلمات تقنية في YouGlish وقولها بصوت عالي.',
       'محادثة صوتية 15 د مع AI عن اللي بنيته النهارده، واطلب منه يصحّح النطق والجمل. وسجّل نفسك دقيقتين.',
       'اشرح اللي بنيته الأسبوع ده بالإنجليزي في 3 دقايق كأنه انترفيو، وسجّل نفسك واسمع التسجيل.']
ENG_INT = 'جاوب 3 أسئلة انترفيو بالإنجليزي بصوتك وسجّل نفسك، و15 د محادثة صوتية مع AI يسألك أسئلة متابعة، وصلّح الإجابة الأضعف.'
ENG_FRI = 'محادثة مع إنسان 30 د: HelloTalk أو Tandem أو tutor. لو ما لقيتش حد، محادثة صوتية مع AI وسجّل نفسك.'
PRIO = 'الأولوية: مصر، وبعدها الخليج، وبعدها remote عالمي.'

days, weeks, ci = [], [], 0
for w in WEEKS:
    n = w['n']; ws = START + dt.timedelta(days=7*(n-1)); we = ws + dt.timedelta(days=6)
    buf = bool(w.get('buffer'))
    wslots = [] if buf else slots[ci*6:(ci+1)*6]
    if not buf: ci += 1
    dsa_topic = ('مراجعة: مسايل قديمة' if buf else ' ← '.join(dict.fromkeys(t for t, _ in wslots)))
    probs = [list(x[3]) for _, x in wslots if x[3]]
    ROLES = 'وظايف Full Stack أو Frontend (React). لو فيها React Native جنب الويب عادي، بس مش وظايف موبايل بس.'
    if n >= 23:
        apply_t, apply_d = 'التقديم (30 د)', '2 طلب جودة + follow-up. ' + ROLES + ' ووظايف AI Full Stack وremote. لينك ShipOps وManhaj في كل طلب. ' + PRIO
    elif n >= 18:
        apply_t, apply_d = 'التقديم (45 د)', '3 طلبات جودة + follow-up. ' + ROLES + ' ومن الأسبوع ده كمان وظايف AI Full Stack وremote. لينك ShipOps' + (' وManhaj' if n >= 22 else '') + ' في كل طلب. ' + PRIO
    elif n >= 13:
        apply_t, apply_d = 'التقديم (45 د)', 'التقديم الجد: 3 طلبات جودة + follow-up. ' + ROLES + ' لينك ShipOps في كل طلب. ' + PRIO
    else:
        apply_t, apply_d = 'التقديم (30 د)', '2 طلب جودة: ' + ROLES + ' CV مناسب وسطرين مخصوصين. ' + PRIO
    eng_t = 'English (45 د)' if n >= 23 else 'English (30 د)'
    wi = 0
    for k in range(7):
        date = ws + dt.timedelta(days=k); i = (date - START).days + 1
        base = dict(i=i, date=date.isoformat(), w=n, dn=dname(date))
        if date.weekday() == 4:  # Friday: light day
            tasks = [
             dict(ic='🔄',k='review',t='مراجعة الأسبوع (30 د)',d='4 أسئلة في Weekly Reviews: إيه اشتغل؟ قدّمت على كام؟ إيه وقّفني؟ إيه التعديل الجاي؟',l=[['Weekly Reviews',REVIEWS],['ملاحظاتي',NOTES]]),
             dict(ic='🧪',k='test',t='اختبار الأسبوع من غير AI (45 د)',d=w['test'],l=[]),
             dict(ic='📚',k='catch',t='كمّل اللي فاضل (ساعة)',d='أي مهمة فاضلة من الأسبوع. مفيش؟ اسمع أصعب درس من مصدر بديل.',l=[]),
             dict(ic='🗣️',k='english',t='English (30 د)',d=ENG_FRI,l=[['HelloTalk','https://www.hellotalk.com/'],['Tandem','https://www.tandem.net/']]),
             dict(ic='📨',k='apply',t='التقديم (30 د)',d='follow-up على طلبات الأسبوع، وطلب جودة واحد.' + (' واكتب بوست LinkedIn الأسبوعي: حاجة اتعلمتها أو بنيتها الأسبوع ده.' if n >= 12 else ''),l=[['موقع الوظايف',JOBS]]),
            ]
            for t in tasks: task_steps(t)
            days.append(dict(base, kind='light', gate=False, topic=f'مراجعة الأسبوع {n}', title=f'{base["dn"]} · مراجعة الأسبوع {n}', tasks=tasks))
            continue
        deep = date.weekday() == 5  # Saturday: long day
        x = w['days'][wi]
        if buf:
            dsa_task = dict(ic='🧩',k='dsa',t='DSA: مراجعة (45 د)',d='حل مسألة قديمة ما قدرتش عليها، أو كمّل واجب فاضل من كورس د. مصطفى.',l=[['NeetCode Roadmap',NEET]])
        else:
            st, ds = wslots[wi]
            dsa_task = dict(ic='🧩',k='dsa',t=f'DSA: {ds[0]} ({"ساعة" if deep else "45 د"})',
                            d=' '.join(p for p in [ds[1], (f'ولو فاضل وقت: {ds[3][0]}.' if ds[3] and ds[0] != 'تمرين' else (f'المسألة: {ds[3][0]}.' if ds[3] else ''))] if p),
                            l=[list(y) for y in ds[2]] + ([list(ds[3])] if ds[3] else []))
        wi += 1
        src = x['srcs']; main = src[0]; alts = src[1:]
        ld = f'{main[0]}: {main[2]}' if main[2] else main[0]
        if alts: ld += '. لو حابب تسمعه من حد تاني: ' + '، '.join(f'{a[0]}' + (f' ({a[2]})' if a[2] else '') for a in alts)
        if buf: ld = 'ارجع لملاحظاتك وآخر Weekly Review، واختار أصعب درس في المرحلة اللي فاتت وذاكره تاني من مصدر بديل.'
        gate = x['topic'].startswith('🚪') or x['topic'].startswith('🏁')
        btitle = x['btitle'][2:] if gate and x['btitle'][:1] in '🚪🏁' else x['btitle']
        eng = ENG_INT if n >= 23 else ENG[(date.weekday() - 5) % 7 if date.weekday() != 5 else 0]
        tasks = [
          dict(ic='📘',k='learn',t=(f'الدرس: راجع أصعب درس (ساعة ونص)' if buf else f'الدرس: {x["ltitle"]} (ساعة ونص)'),d=ld,l=[[a[0],a[1]] for a in src]),
          dict(ic='🚪' if gate else '🛠️',k='build',t=btitle+(' (3 ساعات)' if deep else ' (ساعة ونص)'),d=x['bdesc'],l=[]),
          dsa_task,
          dict(ic='🗣️',k='english',t=eng_t,d=eng,l=[['YouGlish',YOUGLISH]]),
          dict(ic='📨',k='apply',t=apply_t,d=apply_d + (' والنهارده بوابة: اكتب بوست LinkedIn عن اللي خلّصته بلينك وصورة.' if gate else ''),l=[['موقع الوظايف',JOBS]]),
          dict(ic='✍️',k='log',t='التسجيل (15 د)',d='ملاحظة في ملاحظاتي + commit + سطر في سجل الإنجازات.',l=[['ملاحظاتي',NOTES],['سجل الإنجازات',BRAG]]),
        ]
        task_steps(tasks[0], src, buf)
        for t in tasks[1:]: task_steps(t)
        days.append(dict(base, kind='work', gate=gate, deep=deep, topic=x['topic'], title=f'{base["dn"]} · {x["topic"]}', lesson=x['ltitle'], build=x['btitle'], tasks=tasks))
    wd = [d for d in days if d['w'] == n]
    gd = [d['date'] for d in wd if d['gate']]
    weeks.append(dict(n=n, ph=w['ph'], phase=PH[w['ph']][0], title=w['title'], product=w['product'], goal=w['goal'],
        learn=w['learn'], done=w['done'], dsa=dsa_topic, gate=w.get('gate'), buffer=buf, test=w['test'],
        start=ws.isoformat(), end=we.isoformat(), range=f'{short(ws)} – {short(we)}', gdate=gd[0] if gd else we.isoformat(),
        probs=probs))
assert ci == 24
nprobs = len({p[1] for d in days for t in d['tasks'] if t['k']=='dsa' for p in t['l'] if 'leetcode' in p[1] or 'codeforces' in p[1]})
plan = dict(start=START.isoformat(), end=days[-1]['date'], total=len(days), phases=PH, weeks=weeks, days=days, dsaProblems=nprobs)
json.dump(plan, open('../src/data/plan.json','w',encoding='utf8'), ensure_ascii=False, indent=0)
print(len(days), days[0]['title'], '|', days[-1]['title'], '| tasks', sum(len(d['tasks']) for d in days), '| DSA problems', nprobs)
print([(d['date'], d['title']) for d in days if d['gate']])
