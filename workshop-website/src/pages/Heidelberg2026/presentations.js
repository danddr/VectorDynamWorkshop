import * as React from "react"
import XLink from "../../components/xlink"
import Layout from "../../components/layout"
import Seo from "../../components/seo"

const base = "/assets/pdfs/Heidelberg2026/"

const talks = [
  {
    label: "Guy Hendrickx’s presentation on the MOOD platform",
    file: "MOOD_Platform_GuyHendrickx_Nov2026.pdf",
  },
  {
    label: "Paul Taconet’s presentation on the Cartopictus dashboard",
    file: "Cartopictus_PaulTaconet_Nov2026.pdf",
  },
  {
    label: "Stephanie Thomas’s presentation on the BayByeMos dashboard",
    file: "BayByeMos_StephanieThomas_Nov2026.pdf",
  },
  {
    label: "Sergio Natal on the CLIMOS dashboard",
    links: [
      { text: "CLIMOS website", href: "https://climos-project.eu/" },
      { text: "CLIMOS Early Warning System", href: "https://ews.climos-project.eu" },
    ],
  },
  {
    label: "Kamil Erguler’s presentation on the VEClim dashboard",
    file: "VEClim_KamilErguler_Nov2026.pdf",
  },
  {
    label: "Adam Fisher on the EpiOutlook dashboard",
    links: [
      { text: "EpiOutlook indicators", href: "https://epioutlook.bsc.es/en/indicators-tab" },
    ],
  },
]

const days = [
  {
    heading: "Tuesday 24 November",
    folder: "24Nov/",
    talks: [
       {
        label: "Peter Fransson: Temperature-dependent Culex sp life-history traits",
        file: "1_Fransson.pdf",
      },
      {
        label: "Cedric Marsboom: What data do we have available for modelling the WNV enzootic cycle?",
        file: "2_Marsboom_WNVData.pdf",
      },
      {
        label: "Alex Richter-Boix: WNV data session",
        file: "3_RichterBoix.pdf",
      },
      {
        label: "David Roiz: WNV data session",
        file: "4_Roiz.pdf",
      },
      {
        label: "Giovanni Marini: Estimating WNV force of infection through different data: avian biodiversity and human seroprevalence",
        file: "5_Marini.pdf",
      },
      {
        label: "Pride Duve: A hybrid ML-PDE model for the spread of WNV",
        file: "6_Duve.pdf",
      },
      {
        label: "Renke Lühken: Process-based modelling of Culex mosquito dynamics and West Nile virus control",
        file: "7_Luehken.pdf",
      },
      {
        label: "Andrea Radici: Monitoring and modelling vector mosquitoes in urban green spaces from Morocco to the Netherlands: the Biodivecity project",
        file: "9_Radici.pdf",
      },
      {
        label: "Nikos Kollas: The abundance-capacity fraction: a simple indicator for peak abundance timing of Culex mosquitoes",
        file: "8_Kollas.pdf",
      },
      {
        label: "Johannes Bracher: Probabilistic multi-model forecasting of infectious disease spread",
        file: "10_Bracher_Tuesday_Website.pdf",
      },
      {
        label: "Quirine ten Bosch: On the emergence of Usutu and West-Nile Virus into the Netherlands: a synthesis from 5 PhD projects",
        file: "11_QuirinetenBosch.pdf",
      },
      {
        label: "Stephanie Thomas: Climate-Sensitive One Health Modelling of West Nile Virus Transmission Risk in Urban Environments (WNVcombat)",
        file: "12_Thomas.pdf",
      },
      {
        label: "Mariken de Wit: From serology to surveillance: disentangling Usutu and West Nile virus antibody cross-reactivity",
        file: "13_deWit.pdf",
      },
    ],
  },
  {
    heading: "Wednesday 25 November",
    folder: "25Nov/",
    talks: [
      {
        label: "Stella Dafka: Introduction to attributional studies",
        file: "Dafka.pdf",
      },
      {
        label: "Angela Okune: “What keeps a model alive?” Facilitation slides for the discussion on stakeholder involvement and effective communication",
        href: "https://zenodo.org/records/24537420",
      },
    ],
  },
  {
    heading: "Thursday 26 November",
    folder: "26Nov/",
    talks: [
      {
        label: "Stella Dafka: Introduction to climate science",
        file: "26.11_Stella_Dafka.pdf",
      },
    ],
  },
]

const PresentationsPage = () => (
  <Layout workshop="Heidelberg2026">
    <h2>
      16 November webinar: an overview of ready-to-use dashboards for VBD
      management and pandemic preparedness
    </h2>
    <p>
      Below are the slides from the pre-workshop webinar, shared with the
      authors’ consent. Where slides are not available, we link to the
      dashboards.
    </p>

    <ul>
      {talks.map(t => (
        <li key={t.label}>
          {t.file ? (
            <XLink href={base + t.file} download>
              Download {t.label} (PDF)
            </XLink>
          ) : (
            <>
              {t.label}:{" "}
              {t.links.map((l, i) => (
                <React.Fragment key={l.href}>
                  {i > 0 && " | "}
                  <XLink href={l.href}>{l.text}</XLink>
                </React.Fragment>
              ))}
            </>
          )}
        </li>
      ))}
    </ul>

    <h2>24 to 26 November workshop: presentations</h2>
    <p>
      Slides from the workshop talks, shared with the speakers’ consent. More
      presentations will be added as we receive them.
    </p>

    {days.map(d => (
      <section key={d.heading}>
        <h3>{d.heading}</h3>
        <ul>
          {d.talks.map(t => (
            <li key={t.file || t.href}>
              {t.file ? (
                <XLink href={base + d.folder + t.file} download>
                  Download {t.label} (PDF)
                </XLink>
              ) : (
                <XLink href={t.href}>{t.label} (Zenodo)</XLink>
              )}
            </li>
          ))}
        </ul>
      </section>
    ))}
  </Layout>
)

export const Head = () => <Seo title="Presentations – Heidelberg 2026" />

export default PresentationsPage