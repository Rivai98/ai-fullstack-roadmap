import { Link } from 'react-router-dom'
import { DAYS, SAAD, fmtD, hoursAr, saadKey, saadNow, saadTopicDone } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'
import Bdi from '../components/Bdi.jsx'

const KIND = { lec: 'محاضرة', hw: 'واجب', proj: 'مشروع' }
const COURSES = [
  ['دبلومة C++ والبرمجة الكائنية، من محاضرة 10', (t) => t.c === 'cpp'],
  ['دبلومة هياكل البيانات والخوارزميات', (t) => t.c !== 'cpp'],
]
// "From week n" steps of the daily block, as readable labels
const rampLabel = (i) => {
  const [w] = SAAD.ramp[i], next = SAAD.ramp[i + 1]
  if (!next) return `من الأسبوع ${w}`
  return next[0] - w > 1 ? `الأسبوع ${w} و${next[0] - 1}` : `الأسبوع ${w}`
}

export default function Dsa() {
  const { S, set } = useStore()
  const now = saadNow(S)
  const afterH = SAAD.topics.filter((t) => t.after).reduce((a, t) => a + t.hours, 0)
  const weekH = (SAAD.ramp[SAAD.ramp.length - 1][1] * 5 + SAAD.satMax) / 60
  const lastIn = [...SAAD.topics].reverse().find((t) => !t.after)
  const when = (t) => (t.first == null ? 'بعد الخطة' : `اليوم ${t.first} لـ${t.last}${t.partly ? '، وباقيه بعد الخطة' : ''} | ${fmtD(DAYS[t.first - 1].date)}`)

  return (
    <section id="dsa-sec" data-nav="DSA" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={7}>كورسات د. مصطفى سعد</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>دي أساسيات، فليها وقت ثابت كل يوم مش درس في اليوم. المحاضرة حوالي ساعتين، وممكن تاخد منك كذا يوم بين المشاهدة والحل. علّم على المحاضرة أو الواجب لما يخلص فعلاً، ومهمة اليوم بتوريك اللي عليه الدور.</p>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        <h3>الوقت كل يوم</h3>
        <div className="saad-ramp">
          {SAAD.ramp.map(([w, m], i) => <div key={w}><small>{rampLabel(i)}</small><b>{hoursAr(m)}</b></div>)}
          <div><small>السبت</small><b>{hoursAr(SAAD.satMax)}</b></div>
          <div><small>الجمعة</small><b>راحة</b></div>
        </div>
        <span className="muted" style={{ fontSize: 13.5 }}>السبت ساعتين بس عشان فيه ساعتين لمشروع Scrimba.</span>
      </div>

      <div className="saad-sum">
        <div><b>{SAAD.hours} ساعة</b><span>متوسط الكورسين من مكانك</span></div>
        <div><b>{SAAD.planHours} ساعة</b><span>وقتهم جوه الخطة</span></div>
        <div><b dir="ltr">{lastIn.name}</b><span>آخر موضوع جوه الخطة</span></div>
        <div><b>حوالي {Math.round(afterH / weekH)} أسابيع</b><span>الباقي بعد الخطة، بنفس النظام</span></div>
      </div>

      {!now.finished && (
        <div className="saad-cur">
          <span className="muted">اللي عليه الدور ({now.done} من {now.total})</span>
          <b dir="ltr">{now.topic.name}: {now.item.t}</b>
        </div>
      )}

      {COURSES.map(([title, pick]) => (
        <div key={title} style={{ display: 'grid', gap: 8 }}>
          <h3><Bdi>{title}</Bdi></h3>
          {SAAD.topics.map((t, ti) => pick(t) && (
            <details key={t.name} className={'stopic' + (now.ti === ti ? ' live' : '')} open={now.ti === ti}>
              <summary>
                <span className="st-name" dir="ltr">{t.name}</span>
                <span className="st-meta">
                  <span className="pill">حوالي {t.days} {t.days > 10 ? 'يوم' : t.days > 2 ? 'أيام' : t.days === 2 ? 'يومين' : 'يوم'}</span>
                  <span>{t.hours} ساعة</span>
                  <span>{when(t)}</span>
                  <span>{saadTopicDone(S, ti)} من {t.items.length}</span>
                </span>
              </summary>
              <ul className="sitems" dir="ltr">
                {t.items.map((it, ii) => {
                  const id = saadKey(ti, ii), on = !!S[id]
                  return (
                    <li key={id} className={on ? 'on' : ''}>
                      <label><input type="checkbox" checked={on} onChange={(e) => set(id, e.target.checked)} /><span>{it.t}</span></label>
                      <span className="si-k">{KIND[it.kind]}</span>
                      <a href={it.u || t.url} target="_blank" rel="noopener" aria-label={'Open ' + it.t}>↗</a>
                    </li>
                  )
                })}
              </ul>
            </details>
          ))}
        </div>
      ))}

      <div className="saad-how">
        <b>المتوسط محسوب إزاي</b>
        <span>المحاضرة: مدتها مضروبة في 1.75 عشان التوقف وكتابة الكود. الواجب: 25 دقيقة للمسألة السهلة، و50 للمتوسطة، و90 للصعبة. والمواضيع اللي محتاجة وقت تتهضم (الـRecursion والـPointers والـGraphs والـDynamic Programming) عليها زيادة من 15% لـ30%.</span>
        <span>قست مدة 5 محاضرات بس (من ساعة و23 دقيقة لساعتين و26 دقيقة) والباقي تقدير عليهم. ده متوسط، مش وعد: لو موضوع خد أكتر كمّل فيه، و<Link to="/">مهمة اليوم</Link> بتمشي مع علاماتك هنا.</span>
      </div>
    </section>
  )
}
