import { Link } from 'react-router-dom'
import './CorporatePages.css'

const services = [
  ['Manpower Requirement Review','We work with the principal or employer to understand required positions, qualifications, experience, hiring volume, worksite, and other approved manpower requirements.'],
  ['Candidate Sourcing','We source suitable Filipino applicants through OLM recruitment channels and our applicant network.'],
  ['Screening & Evaluation','We conduct initial screening based on employer requirements, including experience and job suitability.'],
  ['Skills / Trade Assessment','For skilled and industrial positions, job-specific or trade assessment can be coordinated where applicable and required.'],
  ['Employer Interviews & Selection','We coordinate online or face-to-face interviews, assessments, and final candidate selection with the employer or principal.'],
  ['Documentation & Processing','We guide selected candidates and coordinate applicable recruitment documentation and Philippine processing requirements.'],
  ['Pre-Departure Preparation','We help prepare selected workers for applicable pre-departure requirements and deployment procedures.'],
  ['Deployment Coordination','We coordinate qualified and fully processed workers through approved overseas deployment.']
]

const skilled = [
  ['Shipbuilding & Shipyard Workers','Recruitment for shipbuilding and shipyard manpower requirements based on the employer’s approved positions and qualifications.'],
  ['Welders','Experienced welding candidates for applicable overseas industrial and shipbuilding requirements.'],
  ['Industrial / Ship Painters','Painters with relevant industrial or shipyard experience according to employer specifications.'],
  ['Factory Workers','Production and factory personnel for applicable approved overseas requirements.'],
  ['Other Skilled Trades','Additional skilled categories may be sourced based on OLM’s actual recruitment capability, approved manpower requirements, and candidate availability.']
]

const household = [
  ['Domestic Workers','Candidate sourcing and screening for household-service requirements in applicable approved markets.'],
  ['Caregivers','OLM has historical recruitment and processing experience with caregiver positions, subject to current approved employer requirements and applicable rules.'],
  ['Household Skills Evaluation','Employment-history review, interviews, and household-skills or job-specific evaluation where applicable.']
]

export default function Employers(){
  return <div className="corporate-page">
    <section className="corporate-hero"><div className="container">
      <span className="eyebrow">FOR INTERNATIONAL EMPLOYERS & PRINCIPALS</span>
      <h1>Filipino Manpower Recruitment for Skilled, Industrial & Household Requirements</h1>
      <p>OLM International Job Placement Corporation partners with overseas employers, principals, and recruitment partners seeking qualified Filipino manpower across skilled, industrial, domestic, and other approved occupational categories.</p>
      <div className="corporate-actions"><Link className="btn btn-primary" to="/contact">Discuss Your Manpower Requirements</Link></div>
    </div></section>

    <section className="corporate-section"><div className="container">
      <span className="eyebrow">RECRUITMENT CAPABILITIES</span><h2>Two Recruitment Tracks. One Experienced Philippine Partner.</h2>
      <p className="section-intro">Whether your manpower requirement is for skilled industrial personnel or household-service workers, OLM can structure sourcing and screening around the positions and qualifications in your approved manpower request.</p>
      <div className="employer-track-grid">
        <article className="employer-track"><span>01</span><h3>Skilled & Industrial Manpower</h3><p>For shipbuilding, industrial, factory, and skilled-trade requirements, with candidate screening and job-specific evaluation where applicable.</p><a href="#skilled">Explore skilled recruitment →</a></article>
        <article className="employer-track"><span>02</span><h3>Domestic & Household Manpower</h3><p>For domestic workers and household-service requirements, with historical experience that also includes caregiver recruitment.</p><a href="#household">Explore household recruitment →</a></article>
      </div>
    </div></section>

    <section className="corporate-section alt-section" id="skilled"><div className="container">
      <span className="eyebrow">SKILLED & INDUSTRIAL MANPOWER</span><h2>Recruit Skilled Filipino Workers</h2>
      <p className="section-intro">OLM supports principals and employers seeking experienced Filipino manpower for skilled and industrial roles. Our recruitment experience includes Japan shipbuilding and related skilled-trade requirements.</p>
      <div className="service-grid">{skilled.map(([t,d])=><article className="service-tile" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      <p className="compliance-note">Positions shown describe recruitment capability and experience, not necessarily current vacancies. Actual recruitment is subject to approved job orders/manpower requests, employer requirements, candidate qualifications, and applicable DMW and destination-country rules.</p>
    </div></section>

    <section className="corporate-section"><div className="container">
      <span className="eyebrow">JAPAN CREDENTIAL</span><h2>Approved Sending Organization for Japan</h2>
      <p className="section-intro">OLM International Job Placement Corporation is included in the Organization for Technical Intern Training (OTIT) official list of Approved Sending Organizations of the Philippines under <strong>OTIT Sending Organization No. PHL000099</strong>. This Japan-specific credential complements OLM's Philippine DMW recruitment license.</p>
      <a className="btn btn-primary" href="https://www.otit.go.jp/upload/docs/260115r_PHL.pdf" target="_blank" rel="noopener noreferrer">Verify OLM on the Official OTIT List</a>
    </div></section>

    <section className="corporate-section" id="household"><div className="container">
      <span className="eyebrow">DOMESTIC & HOUSEHOLD MANPOWER</span><h2>Domestic Worker & Caregiver Recruitment Experience</h2>
      <p className="section-intro">OLM also supports employers and recruitment partners requiring qualified household-service personnel, with screening and preparation tailored to the approved position and destination requirements.</p>
      <div className="service-grid">{household.map(([t,d])=><article className="service-tile" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>


    <section className="corporate-section alt-section"><div className="container">
      <span className="eyebrow">HISTORICAL RECRUITMENT EXPERIENCE</span><h2>Experience Across Multiple Occupational Sectors</h2>
      <p className="section-intro">Across more than three decades, OLM has recruited and/or processed workers for overseas placement in a range of occupations. Historical experience includes the categories below.</p>
      <div className="service-grid">
        <article className="service-tile"><h3>Engineering & Technical</h3><p>Engineers — Japan and Malaysia; Quality Control Personnel — Iran.</p></article>
        <article className="service-tile"><h3>Skilled Trades</h3><p>Welders and Pipe Fitters — Iran; plus OLM's Japan shipbuilding and skilled-trades experience.</p></article>
        <article className="service-tile"><h3>Healthcare</h3><p>Nurses — Singapore.</p></article>
        <article className="service-tile"><h3>Domestic & Household</h3><p>Domestic Helpers — Singapore and other established OLM markets; Caregivers — Taiwan.</p></article>
        <article className="service-tile"><h3>Hospitality / Training</h3><p>Hotel internship placements — United States.</p></article>
      </div>
      <p className="compliance-note">Historical positions do not necessarily represent current vacancies. Applicants should refer to Current Job Opportunities for active recruitment. OLM has also provided processing assistance for eligible overseas employment cases outside its regular recruitment activities; processing-only destinations are not presented as OLM recruitment markets.</p>
    </div></section>

    <section className="corporate-section"><div className="container"><span className="eyebrow">END-TO-END SUPPORT</span><h2>Our Recruitment Services</h2><div className="service-grid">{services.map(([t,d])=><article className="service-tile" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>

    <section className="process-band"><div className="container"><h2>Our Recruitment Process</h2><div className="process-row">{['Requirement Review','Candidate Sourcing','Screening','Assessment','Employer Selection','Processing','Deployment'].map((x,i)=><div className="process-step" key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong></div>)}</div></div></section>

    <section className="employer-final-cta"><div className="container"><span className="eyebrow">PARTNER WITH OLM</span><h2>Looking for Filipino Manpower?</h2><p>Whether you require skilled workers, industrial personnel, domestic workers, caregivers, or another category supported by OLM's recruitment experience, discuss your manpower requirements with OLM International.</p><Link className="btn btn-primary" to="/contact">Discuss Your Manpower Requirements</Link></div></section>
  </div>
}
