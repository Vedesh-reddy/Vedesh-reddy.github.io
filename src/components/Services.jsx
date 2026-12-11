import { projects, services } from '../data.js'
import Icon from './Icon.jsx'

function Mock({ type }) {
  if (type === 'store') {
    return <img src={`/projects/${projects[3].shots[0]}.webp`} alt="" loading="lazy" className="mock__img" />
  }
  if (type === 'code') {
    return (
      <div className="mock-code">
        <div className="mock-code__bar"><i /><i /><i /><span>checkout.js</span></div>
        <pre>
          <code>
            <b>router</b>.post(<s>'/order'</s>, auth, <b>async</b> (req, res) =&gt; {'{'}{'\n'}
            {'  '}<b>const</b> cart = <b>await</b> Cart.find(req.user){'\n'}
            {'  '}<b>const</b> pay = <b>await</b> gateway.charge(cart){'\n'}
            {'  '}<b>if</b> (!pay.ok) <b>return</b> res.status(<u>402</u>){'\n'}
            {'  '}res.json(<b>await</b> Order.place(cart)){'\n'}
            {'}'})
          </code>
        </pre>
      </div>
    )
  }
  return (
    <div className="mock-api">
      <div className="mock-api__node mock-api__node--main">Storefront</div>
      <div className="mock-api__lines" />
      <div className="mock-api__row">
        <div className="mock-api__node">Payments</div>
        <div className="mock-api__node">OTP Auth</div>
        <div className="mock-api__node">Inventory</div>
      </div>
      <div className="mock-api__tags"><span>REST</span><span>SOAP</span><span>OAuth 2.0</span></div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head" data-reveal>
          <h2 id="services-title" className="h-section" data-reveal="mask">
            My <span className="accent">Services</span>
          </h2>
          <p>From the page a shopper taps on to the payment gateway behind it: one engineer across the whole storefront.</p>
        </div>

        <div className="services__grid" data-stagger="up">
          {services.map((s) => (
            <article className="service" key={s.title}>
              <h3>{s.title}</h3>
              <div className="service__body">
                <p>{s.text}</p>
                <div className="service__stack">
                  <div className="service__layer service__layer--1" aria-hidden="true" />
                  <div className="service__layer service__layer--2" aria-hidden="true" />
                  <div className="service__shot" aria-hidden="true"><Mock type={s.mock} /></div>
                  <a className="service__go" href="#projects" aria-label={`See projects for ${s.title}`}>
                    <Icon name="arrow" size={26} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
