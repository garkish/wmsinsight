import { Link } from 'react-router-dom'

export default function GuideTesting() {
  return (
    <article className="section guide">
      <div className="container container-narrow">
        <Link to="/guides" className="back-link">&larr; All Guides</Link>
        <h1>Testing a WMS Before Go-Live: What UAT Usually Misses</h1>
        <p className="guide-meta">
          A practitioner&rsquo;s test plan for warehouse management go-lives &mdash; the scenarios, data, devices,
          and volume checks that decide whether week one is boring or a war room.
        </p>

        <p>
          Most WMS projects have a test phase on the plan. Fewer have a test phase that resembles the
          warehouse. The pattern I see again and again: UAT scripts pass, sign-off happens, and the first
          real wave on go-live day finds a label that won&rsquo;t print, a picker who isn&rsquo;t allowed to
          short a line, and an RF screen that times out halfway through a pallet. None of those were bugs
          in the software. They were gaps in what got tested.
        </p>
        <p>
          This applies whichever platform you run &mdash; Infios, SAP EWM, Manhattan, Blue Yonder, or anything
          else. The test plan below is what I now push for on every implementation.
        </p>

        <h2>Why WMS testing is harder than it looks</h2>
        <p>
          A WMS isn&rsquo;t a set of screens you can test one at a time. Every transaction changes state that
          the next one depends on: a receipt creates inventory, putaway moves it, allocation reserves it,
          picking consumes it, and shipping closes it out while sending messages to the ERP and the carrier.
          A test that checks one screen in isolation tells you very little. On top of that, the WMS lives in
          the physical world &mdash; scanners, printers, label stock, dock doors, and people in a hurry.
        </p>

        <h2>The layers I plan for</h2>
        <ul>
          <li>
            <strong>Configuration checks</strong>: locations, zones, item setups, units of measure, user
            roles, and rules. Boring, fast, and the source of a surprising share of go-live issues.
          </li>
          <li>
            <strong>End-to-end scenarios</strong>: receipt to putaway to pick to ship, run as one chain with
            the same inventory, not as separate scripts with fresh data each time.
          </li>
          <li>
            <strong>Integration tests</strong>: real messages to and from the ERP, carrier systems, and any
            WCS or automation, including the exceptions. My{' '}
            <Link to="/guides/wms-erp-integrations">integration guide</Link> covers the failure modes.
          </li>
          <li>
            <strong>Device and print tests</strong>: the actual scanners, the actual printers, the actual
            label stock, on the warehouse network &mdash; not a laptop emulator on the office Wi-Fi.
          </li>
          <li>
            <strong>Volume tests</strong>: wave release, allocation, and batch jobs at peak-day volume.
          </li>
          <li>
            <strong>Cutover rehearsal</strong>: the data load, the open-order and inventory conversion, and
            the reconcile, timed end to end.
          </li>
          <li>
            <strong>Regression</strong>: a repeatable set you can run again after every fix, patch, and
            upgrade.
          </li>
        </ul>

        <h2>What UAT scripts usually miss</h2>
        <h3>1. Only the happy path</h3>
        <p>
          Scripts written from the design document test what the design says should happen. The floor spends
          its day on what shouldn&rsquo;t: short picks, damaged cartons, over-receipts, a location that&rsquo;s
          physically empty but full in the system, an order cancelled while it&rsquo;s being picked. Build an
          exception catalog first and make sure each exception has at least one scenario. If a scenario
          doesn&rsquo;t have a &ldquo;what if the operator presses escape here&rdquo; step, it&rsquo;s a demo,
          not a test.
        </p>

        <h3>2. Test users who can do everything</h3>
        <p>
          Testers are often set up with broad or admin rights because it saves time. Then go-live day is the
          first time a real picker, with a real role, tries to adjust inventory or override a location and
          gets &ldquo;not authorized.&rdquo; Run at least one full cycle with users set up exactly like
          production roles, and test that the restricted actions are actually restricted.
        </p>

        <h3>3. Test data that doesn&rsquo;t look like production</h3>
        <p>
          Five tidy items with one unit of measure each won&rsquo;t find the problems. Real item masters have
          case and inner pack quantities that disagree, lot and serial controlled items, catch weight,
          hazardous goods, and SKUs that belong to more than one client in a{' '}
          <Link to="/guides/multi-client-3pl-wms">multi-client warehouse</Link>. Pull a representative sample
          from the real master data, including the awkward items, and seed it the same way every time so a
          failed test can be rerun.
        </p>

        <h3>4. Labels, documents, and printers</h3>
        <p>
          Printing is where I see the most avoidable go-live pain. Carrier labels that scan in the office but
          fail the carrier&rsquo;s check, retail compliance labels with the wrong field, packing lists that
          spill onto a second page, a printer mapped to the wrong dock. Print every document on the
          production printer model and stock, and have someone scan the output with the receiving party&rsquo;s
          rules in hand.
        </p>

        <h3>5. RF screens under real conditions</h3>
        <p>
          Screen flows behave differently on a handheld at the back of the building. Paging through long
          lists, function keys that differ between devices, session timeouts during a long pallet build, and
          Wi-Fi dead spots in the freezer all show up only on the floor. Walk the main RF flows with the
          actual devices in the actual aisles before go-live, and time them.
        </p>

        <h3>6. Volume and timing</h3>
        <p>
          A wave that releases in two seconds with 50 orders can take minutes with 20,000, and allocation
          logic that looks fine on a small set can lock tables at peak. Load a realistic peak day into the test
          environment and run the release, allocation, and replenishment jobs at that volume. Also test the
          time-based work: end-of-day close, billing runs, cycle count generation, and anything scheduled
          overnight.
        </p>

        <h3>7. Cutover itself</h3>
        <p>
          The go-live weekend has its own steps: freeze, extract, load, convert open orders and inventory,
          reconcile, and release. Teams rehearse the software and then do the cutover for the first time
          for real. Run at least one full dress rehearsal with the same people, the same scripts, and a
          stopwatch, and agree the reconcile tolerance before anyone sees the numbers.
        </p>

        <h2>Regression testing matters more every year</h2>
        <p>
          Go-live isn&rsquo;t the last time you test. Every fix during hypercare, every configuration change,
          and every upgrade can break a flow that worked last week. That&rsquo;s more pressing as WMS moves to
          SaaS with updates on the vendor&rsquo;s schedule. Manhattan, for example, describes Manhattan Active
          Warehouse Management as versionless, with new features arriving every 90 days. Oracle&rsquo;s WMS
          Cloud publishes a quarterly update preparation guide that asks customers to keep a test environment
          close to production and test their main processes and integrations before each update reaches
          production.
        </p>
        <p>
          Whatever the platform, the answer is the same: a regression set you can run on demand. In practice
          that means:
        </p>
        <ul>
          <li>Scenarios written as repeatable scripts, with their own seed data and expected results</li>
          <li>A test environment kept in step with production configuration, not left to drift</li>
          <li>The highest-volume RF flows and the integrations automated first, since they hurt most when they break</li>
          <li>Results kept per run, so you can see what changed between this week and last</li>
        </ul>
        <p>
          Automation doesn&rsquo;t replace a person walking the floor with a scanner. It does mean that person
          spends their time on the new and risky parts instead of re-checking receiving for the tenth time.
        </p>

        <h2>Go / no-go criteria worth writing down early</h2>
        <ul>
          <li>Every exception in the catalog has a passed scenario, or a signed-off workaround</li>
          <li>All production documents printed and scanned on production hardware</li>
          <li>One full cycle passed with production user roles</li>
          <li>Peak-volume wave and batch jobs completed inside the agreed time</li>
          <li>Cutover rehearsal completed, timed, and reconciled within tolerance</li>
          <li>Interface queues empty and reconciled at the end of the last test cycle</li>
          <li>A named hypercare owner for each area, and a rollback or pause plan for the dock</li>
        </ul>
        <p>
          Agreeing these before testing starts takes the politics out of the go / no-go meeting. The question
          becomes &ldquo;did we meet the list,&rdquo; not &ldquo;how do we feel.&rdquo;
        </p>

        <h2>Bottom line</h2>
        <p>
          The software is rarely what fails at go-live. What fails is the part nobody tested: the role, the
          printer, the awkward item, the peak-day wave, the cutover step done for the first time at 3&nbsp;a.m.
          Test the warehouse you actually run, keep the tests repeatable, and you buy yourself a boring first
          week &mdash; which is the best kind.
        </p>

        <div className="inline-cta">
          <h3>Planning a WMS go-live or upgrade?</h3>
          <p>
            A review of your test plan, exception catalog, and cutover rehearsal before the date is fixed is
            far cheaper than a week of hypercare firefighting.
          </p>
          <Link to="/consulting" className="btn btn-primary">Get Implementation Advice &rarr;</Link>
        </div>
      </div>
    </article>
  )
}
