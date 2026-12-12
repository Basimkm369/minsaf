import { ArrowRight, BriefcaseBusiness, Building2, Calculator, Clipboard, Globe2, Landmark, Scale, ShieldCheck, Wallet } from 'lucide-react'

const services = [
  { title: 'Audit and Assurance Services', text: 'We offer comprehensive Audit and Assurance Services aimed at enhancing the credibility of financial information', icon: ShieldCheck },
  { title: 'Risk Advisory Services', text: 'Our Risk Advisory Services are designed to help organizations proactively identify, assess and manage risk.', icon: BriefcaseBusiness },
  { title: 'Direct Taxation Services', text: 'Our Direct Tax Advisory Services are designed to provide strategic guidance and compliance.', icon: Wallet },
  { title: 'GST Advisory Services', text: 'Our firm provides end-to-end support to ensure businesses remain compliant with evolving GST laws.', icon: Globe2 },
  { title: 'Corporate Tax Advisory Services', text: 'Our Corporate Tax Advisory Services are tailored to meet the evolving needs of businesses.', icon: Landmark },
  { title: 'Corporate Law & Related Matters', text: 'Our team offers comprehensive legal and compliance support under Indian corporate laws.', icon: Scale },
  { title: 'Transaction Advisory Services', text: 'We offer a comprehensive suite of Transaction Advisory Services to guide clients through important decisions.', icon: Calculator },
  { title: 'Business Process Outsourcing (BPO) Services', text: 'We offer scalable BPO solutions to help businesses streamline operations and reduce costs.', icon: Building2 },
  { title: 'Virtual CFO & Strategic Financial Advisory', text: 'Our Virtual CFO and Strategic Financial Advisory services provide high-level financial guidance.', icon: Clipboard },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon
          return <article className="service-card" key={service.title}>
            <div className="service-icon"><Icon size={32} strokeWidth={1.8} /></div>
            <div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">Read More <ArrowRight size={17} strokeWidth={3} /></a></div>
          </article>
        })}
      </div>
    </section>
  )
}

