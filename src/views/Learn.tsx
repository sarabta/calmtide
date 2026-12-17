import { SupportInfo } from '../components/Support';

/** Plain-language background, the evidence as it stands, and where to get help. */
export function Learn() {
  return (
    <div className="page prose">
      <header className="page-head">
        <h1>Learn &amp; safety</h1>
        <p className="lead">What the exercises are based on, how strong the evidence is, and when to get more help.</p>
      </header>

      <SupportInfo />

      <section className="card">
        <h2>What EMDR is</h2>
        <p>
          Eye Movement Desensitization and Reprocessing is a structured psychotherapy in eight phases: history-taking, preparation,
          assessment, desensitization, installation, body scan, closure and re-evaluation. In the middle phases the client holds a
          distressing memory in mind while following left-right stimulation: eye movements, tones or taps.
        </p>
        <p>
          It is recommended for post-traumatic stress by bodies including the World Health Organization, the International Society for
          Traumatic Stress Studies, the UK’s NICE and the American Psychological Association, with different strengths of recommendation.
        </p>
      </section>

      <section className="card">
        <h2>What this app does</h2>
        <p>
          Calmtide takes the <strong>preparation</strong> phase only: the skills therapists teach before any memory work so that clients
          can steady themselves. Calm place, butterfly hug, container, light stream, four elements and resource strengthening all come
          from that phase. They are paired with paced breathing and sensory grounding.
        </p>
        <p>
          Stimulation here is slow and in short sets, and only ever paired with something calm or strong. The fast, long sets used to
          reprocess memories are kept on a separate screen for use with a therapist.
        </p>
      </section>

      <section className="card">
        <h2>How strong is the evidence?</h2>
        <p>Honestly: mixed, and it depends on which part you mean.</p>
        <table className="evidence">
          <tbody>
            <tr>
              <th>EMDR therapy for anxiety</th>
              <td>
                A 2020 meta-analysis of 17 randomised trials (647 people) found moderate reductions in anxiety, panic and phobia symptoms.
                A 2026 umbrella review agreed EMDR reduces anxiety on average, but found its edge over other active treatments small and
                the underlying studies of low quality. All of this is therapist-delivered EMDR, not self-help.
              </td>
            </tr>
            <tr>
              <th>Doing EMDR on yourself</th>
              <td>
                Barely studied. A 2020 review in BJPsych Open found a single small study and concluded that the risks and benefits are
                unknown. Professional bodies advise against reprocessing trauma alone. That is why this app does not offer it.
              </td>
            </tr>
            <tr>
              <th>Left-right stimulation for calming</th>
              <td>
                Using slow, short sets to strengthen positive imagery is standard clinical practice, but it rests on clinical consensus
                more than controlled trials, and at least one laboratory study has questioned whether the stimulation adds much to the
                imagery itself. Treat it as a pleasant way to anchor attention; the imagery and the breathing are probably doing a good
                share of the work.
              </td>
            </tr>
            <tr>
              <th>Eyes, sound or taps?</th>
              <td>
                In a 2013 study of 64 patients, eye movements reduced the emotional charge of memories more than tones did, though most
                people preferred the tones. For calming, use whichever is most comfortable.
              </td>
            </tr>
            <tr>
              <th>Paced breathing</th>
              <td>
                The best-supported part. A 2023 meta-analysis of randomised trials found breathwork lowers stress and, modestly, anxiety. A
                2023 Stanford trial (111 people, five minutes a day for a month) found cyclic sighing improved mood more than mindfulness
                meditation, with anxiety falling in all groups.
              </td>
            </tr>
            <tr>
              <th>5-4-3-2-1 grounding</th>
              <td>Widely taught and low-risk, but not tested in its own trials. A useful in-the-moment skill, not a treatment.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Using it safely</h2>
        <ul>
          <li>
            <strong>Stop if it turns unpleasant.</strong> If a set brings up upsetting images, memories or body sensations, press Stop
            &amp; ground. Do not try to push through.
          </li>
          <li>
            <strong>Do not target bad memories.</strong> Pair stimulation only with calm, safe or strong material.
          </li>
          <li>
            <strong>Seizures and light sensitivity.</strong> If you have epilepsy, a seizure history, or migraines or dizziness from moving
            light, turn the moving dot off and use sound or self-tapping, and check with your doctor. The dot moves smoothly and never
            flashes, but following it is still a visual task.
          </li>
          <li>
            <strong>Feeling unreal or far away.</strong> If you tend to “space out”, lose time or feel detached from your body, use the
            grounding and breathing exercises, keep your eyes open, and work with a professional before trying imagery.
          </li>
          <li>
            <strong>Eye strain.</strong> Sit an arm’s length away, keep your head still, blink normally and stop if your eyes hurt.
          </li>
          <li>
            <strong>Never while driving</strong> or doing anything that needs your attention.
          </li>
          <li>
            <strong>Breathing.</strong> If you feel dizzy or tingly, breathe normally for a while. Skip breath-holds if you are pregnant or
            have a heart or lung condition, unless your doctor agrees.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2>Sources</h2>
        <ul className="sources">
          <li>Yunitri N. et al. (2020). The effectiveness of EMDR toward anxiety disorder: a meta-analysis of randomized controlled trials. Journal of Psychiatric Research, 123.</li>
          <li>Antuña-Camblor C. et al. (2026). Efficacy of EMDR for anxiety: an umbrella review and meta-meta-analysis. Journal of Anxiety Disorders, 124.</li>
          <li>Waterman L., Cooper M. (2020). Self-administered EMDR therapy: potential solution or unregulated recipe for disaster? BJPsych Open, 6(6).</li>
          <li>de Jongh A. et al. (2013). The impact of eye movements and tones on disturbing memories involving PTSD and other mental disorders. Journal of Behavior Therapy and Experimental Psychiatry, 44(4).</li>
          <li>Hornsveld H. et al. (2011). Evaluating the effect of eye movements on positive memories such as those used in resource development and installation. Journal of EMDR Practice and Research, 5(4).</li>
          <li>Balban M. et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1).</li>
          <li>Fincham G. et al. (2023). Effect of breathwork on stress and mental health: a meta-analysis of randomised-controlled trials. Scientific Reports, 13.</li>
          <li>Jarero I., Artigas L. The EMDR therapy butterfly hug method for self-administered bilateral stimulation.</li>
          <li>Shapiro E. The four elements exercise for stress management. Shapiro F. (2018). EMDR therapy: basic principles, protocols and procedures (3rd ed.).</li>
        </ul>
        <p className="hint">Calmtide is a self-care tool. It is not a medical device and does not diagnose, treat or cure any condition.</p>
      </section>
    </div>
  );
}
