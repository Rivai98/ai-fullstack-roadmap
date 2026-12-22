import { SecTitle } from '../components/Layout.jsx'
import Bdi from '../components/Bdi.jsx'

const SCHED = [
  ['var(--accent)', '10 د', '🧠 Recall', 'تقفل كل حاجة وتكتب من دماغك أهم 3 أفكار من آخر مرة، وبعدها تراجع على ملاحظاتك.'],
  ['var(--accent)', '2.5 س', '🎯 Scrimba', 'الدروس المحددة في هدف اليوم، بالترتيب. توقّف عند كل challenge وتحلّه قبل ما تشوف الحل.'],
  ['var(--accent)', '45 د', '🔨 Rebuild', 'تعيد الـchallenge الأساسي من ملف فاضي، من غير فيديو ومن غير AI. وبعدها push على GitHub. لو اليوم فيه solo project، بتبدأه في الـ45 د دول.'],
  ['var(--p2)', '45 د', '🧩 DSA', 'كورس C++ مع د. مصطفى سعد بالترتيب من درس 10، وبعد كل 3 دروس يوم تمرين.'],
  ['var(--int)', '30 د', '🔁 العادات', 'English بصوتك 20 د، وتسجيل 10 د: اتعلمت إيه، إيه اللي مش واضح، وأول خطوة المرة الجاية.'],
]
const DAYS = [
  ['يوم عادي (حوالي 4.5 ساعة)', 'هدف واحد بس: الـRecall والـScrimba والـRebuild كلهم مهمة واحدة 🎯، وجنبها DSA والعادات.'],
  ['السبت يوم طويل (حوالي 7 ساعات)', 'نفس اليوم، والـDSA ساعة، وزيادة ساعتين للـsolo project بتاع Scrimba اللي عليه الدور (بتبدأه يوم درسه 45 د، وتخلصه السبت). لو مفيش، بتبني حاجة صغيرة لوحدك.'],
  ['الجمعة يوم مراجعة (حوالي 3 ساعات)', 'اختبار الأسبوع من دماغك من غير AI، وWeekly Review، وتكمّل اللي فاضل، وEnglish مع إنسان، وتقديم.'],
  ['التقديم', 'لحد ما تعدّي بوابة React: يوم الجمعة بس. بعدها كل يوم 30 د جوه العادات.'],
  ['البوابة', 'آخر كل مرحلة: تبني حاجة من الصفر في 3 ساعات من غير AI. المرحلة اللي بعدها بتفتح لما كل شروط Done when تتحقق، مش لما ييجي تاريخ.'],
  ['اتأخرت؟', 'مفيش متأخر: الموقع بيوريك أول هدف لسه ما خلصش، والتواريخ تقدير بس. القاعدة: ما تفوّتش يومين ورا بعض.'],
  ['AI', 'مدرس مش بيعمل الشغل: «اشرحلي» أو «اديني hint» بس. الـRebuild والبوابات من غير AI خالص.'],
]

// Every rule above comes from one of these
const EVIDENCE = [
  ['هدف محدد ليه مقياس، مش «هذاكر شوية»', 'Goal-setting theory (Locke & Latham 2002)', 'الأهداف المحددة والصعبة شوية بتدّي أداء أعلى من «اعمل اللي تقدر عليه». عشان كده كل يوم هدف واحد SMART وليه Done when.', 'https://goal-lab.psych.umn.edu/orgpsych/2020/readings/5.%20Motivation/Locke%20&%20Latham%20(2002).pdf'],
  ['خطة «لو كذا، هعمل كذا»', 'Implementation intentions (Gollwitzer & Sheeran 2006)', 'تحليل لـ94 اختبار: خطة بتحدد إمتى وفين وإزاي، أثرها متوسط لكبير (d = 0.65) على تحقيق الهدف. عشان كده كل جمعة تكتب ميعاد ومكان كل يوم، وخطة لأكبر حاجة بتوقفك.', 'https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f'],
  ['تختبر نفسك وتوزّع المذاكرة', 'Dunlosky et al. 2013', 'أعلى تقنيتين في الفايدة: إنك تختبر نفسك (practice testing) وتوزّع المذاكرة على أيام (distributed practice). وإعادة القراية والتظليل فايدتهم قليلة. عشان كده Recall كل يوم، واختبار كل جمعة، والملاحظات ليها ميعاد مراجعة.', 'https://www.psychologicalscience.org/journals/pspi/1529100612453266/'],
  ['تبني بنفسك مش تتفرج', 'Deliberate practice (Ericsson et al. 1993)', 'التحسن بييجي من تمرين مقصود على حاجة أصعب شوية من مستواك، ومعاه feedback. ونفس البحث لقى إن التمرين المركز ليه سقف بضع ساعات في اليوم. عشان كده Rebuild من الصفر، وبوابات من غير AI، ويومك 4 لـ5 ساعات بس.', 'https://lirias.kuleuven.be/316700'],
  ['ما تفوّتش يومين', 'Habit formation (Lally et al. 2010)', 'العادة بتاخد في المتوسط 66 يوم عشان تبقى أوتوماتيك (من 18 لـ254 يوم)، وإن يوم واحد فايت ما أثّرش بشكل واضح. عشان كده أول شهرين هدفهم الاستمرار، ويوم فايت عادي، بس مش اتنين.', 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit'],
  ['تشوف تقدمك كل يوم', 'The Progress Principle (Amabile & Kramer 2011)', 'من بين كل الحاجات اللي بتأثر على حماس الناس في شغلهم، أقواها إنهم يحسوا إنهم بيتقدموا ولو خطوة صغيرة. عشان كده سطر التسجيل اليومي، والعداد في الصفحة الرئيسية.', 'https://www.hbs.edu/faculty/Pages/item.aspx?num=40244'],
  ['التواريخ تقدير مش وعد', 'Planning fallacy (Buehler, Griffin & Ross 1994)', 'الناس بتقدّر وقت مهامها أقل من الحقيقة، حتى لو اتأخروا قبل كده. عشان كده المراحل بتخلص بالشروط، وكل مرحلة ليها تقدير ومعاه احتياطي.', 'https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf'],
]

export default function Today() {
  return (
    <section id="today" data-nav="يومك" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={2}>شكل يومك</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>4 لـ5 ساعات مذاكرة مركزة، جنب شغلك في زون نت (2:00 لـ6:00). نفس الترتيب كل يوم، والمهام نفسها مكتوبة بالإنجليزي.</p>
      </div>
      <div className="grid2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 8 }}>
          <h3>يوم عادي</h3>
          <ol className="sched">
            {SCHED.map(([c, t, b, d]) => (
              <li key={b} style={{ '--c': c }}><span className="t">{t}</span><span className="k" /><div><b>{b}</b><span className="d"><Bdi>{d}</Bdi></span></div></li>
            ))}
          </ol>
        </div>
        <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <h3>القواعد</h3>
          <div className="method" style={{ gridTemplateColumns: '1fr' }}>
            {DAYS.map(([b, s]) => <div key={b}><b>{b}</b><span><Bdi>{s}</Bdi></span></div>)}
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <h3>ليه الخطة كده؟ الأبحاث اللي وراها</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="comp lib">
            <thead><tr><th>القاعدة</th><th>البحث</th><th>بيقول إيه، وإزاي اتطبق</th></tr></thead>
            <tbody>
              {EVIDENCE.map(([rule, src, what, url]) => (
                <tr key={rule}>
                  <td><b>{rule}</b></td>
                  <td className="use"><a href={url} target="_blank" rel="noopener" dir="ltr">{src}</a></td>
                  <td><Bdi>{what}</Bdi></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
