# -*- coding: utf-8 -*-
import json, datetime as dt
from src import *
from weeks import WEEKS
START = dt.date(2026, 11, 29)  # Sunday
DAYN = ['الاتنين','التلات','الأربع','الخميس','الجمعة','السبت','الأحد']  # python weekday 0=Mon
MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
PH = {'p0':['الرجوع','var(--prep)'],'p1':['الباك إند','var(--p1)'],'p2':['React + Full-Stack','var(--p2)'],'p3':['AI Engineering','var(--p3)'],'p4':['مهندس قوي + انترفيو','var(--int)']}
def dname(x): return f'{DAYN[x.weekday()]} {x.day} {MON[x.month-1]}'
def short(x): return f'{x.day} {MON[x.month-1]}'
LC = 'https://leetcode.com/problems/'
days=[]; weeks=[]
for w in WEEKS:
    n=w['n']; ws=START+dt.timedelta(days=7*(n-1)); we=ws+dt.timedelta(days=6)
    weeks.append(dict(n=n, ph=w['ph'], phase=PH[w['ph']][0], title=w['title'], product=w['product'], goal=w['goal'],
        learn=w['learn'], done=w['done'], dsa=w['dsa'], gate=w.get('gate'), test=w['test'],
        start=ws.isoformat(), end=we.isoformat(), range=f'{short(ws)} – {short(we)}',
        probs=[[a,LC+b+'/'] for a,b in w['probs']]))
    apply_t = 'التقديم (ساعة)' if n>=10 else 'التقديم (30 د)'
    apply_d = ('5 طلبات جودة + لينك ShipOps + follow-up + referral.' if n>=10 else 'وظايف Full Stack أو Frontend أو Mobile مناسبة لخبرتك. CV مناسب + سطرين + follow-up.')
    if n>=13: apply_d += ' وضيف شركات remote برا.'
    wi=0
    for k in range(7):
        date=ws+dt.timedelta(days=k); i=(date-START).days+1
        base=dict(i=i, date=date.isoformat(), w=n, dn=dname(date))
        if k==5:  # Friday light
            tasks=[
             dict(ic='🔄',k='review',t='مراجعة الأسبوع (30 د)',d='4 أسئلة في Weekly Reviews: إيه اشتغل؟ قدّمت على كام؟ إيه وقّفني؟ إيه التعديل الجاي؟ وراجع ملاحظاتي.',l=[['Weekly Reviews',REVIEWS],['ملاحظاتي',NOTES]]),
             dict(ic='🧪',k='test',t='اختبار الأسبوع من غير AI (45 د)',d=w['test'],l=[]),
             dict(ic='📚',k='catch',t='كمّل اللي فاضل (ساعة)',d='أي مهمة فاضلة من الأسبوع. مفيش؟ اسمع أصعب درس من مصدر بديل.',l=[]),
             dict(ic='📨',k='apply',t=apply_t,d=apply_d,l=[['موقع الوظايف',JOBS]]),
            ]
            days.append(dict(base, kind='light', gate=False, topic=f'مراجعة الأسبوع {n}', title=f'{base["dn"]} · مراجعة الأسبوع {n}', tasks=tasks))
            continue
        x=w['days'][wi]; pn,pslug=w['probs'][wi]; wi+=1
        src=x['srcs']; main=src[0]; alts=src[1:]
        ld = f'{main[0]}: {main[2]}' if main[2] else main[0]
        if alts: ld += '. لو حابب تسمعه من حد تاني: ' + '، '.join(f'{a[0]}' + (f' ({a[2]})' if a[2] else '') for a in alts)
        gate = x['topic'].startswith('🚪') or x['topic'].startswith('🏁')
        tasks=[
          dict(ic='📘',k='learn',t=f'الدرس: {x["ltitle"]} (ساعتين)',d=ld,l=[[a[0],a[1]] for a in src]),
          dict(ic='🚪' if gate else '🛠️',k='build',t=(x['btitle'][2:] if gate and x['btitle'][:1] in '🚪🏁' else x['btitle'])+' (ساعتين)',d=x['bdesc'],l=[]),
          dict(ic='🧩',k='dsa',t=f'DSA: {w["dsa"]} (ساعة)',d=(f'مفهوم الأسبوع من كورس مصطفى سعد، وبعده المسألة: {pn}. واشرح الحل بصوتك بالإنجليزي.' if wi==1 else f'المسألة: {pn}. حاول 25 د لوحدك، وبعدها اشرح الحل بصوتك بالإنجليزي.'),l=[[pn,LC+pslug+'/'],['NeetCode',NEET]]),
          dict(ic='📨',k='apply',t=apply_t,d=apply_d,l=[['موقع الوظايف',JOBS]]),
          dict(ic='✍️',k='log',t='التسجيل (20 د)',d='ملاحظة في ملاحظاتي + commit + سطر في سجل الإنجازات.',l=[['ملاحظاتي',NOTES],['سجل الإنجازات',BRAG]]),
        ]
        days.append(dict(base, kind='work', gate=gate, topic=x['topic'], title=f'{base["dn"]} · {x["topic"]}', lesson=x['ltitle'], build=x['btitle'], tasks=tasks))
plan=dict(start=START.isoformat(), end=days[-1]['date'], total=len(days), phases=PH, weeks=weeks, days=days)
json.dump(plan, open('../src/data/plan.json','w',encoding='utf8'), ensure_ascii=False, indent=0)
print(len(days), days[0]['title'], '|', days[-1]['title'])
print([ (d['date'],d['title']) for d in days if d['gate']])
