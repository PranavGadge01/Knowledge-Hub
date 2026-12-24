import { useState } from 'react'
import { ArrowDown, CircleUserRound, CreditCard, Database, ShoppingBag, Utensils } from 'lucide-react'
import './food-delivery-architecture.css'

const services = [
  { name:'User', icon:CircleUserRound, request:'PATCH /users/7', action:'Change a delivery address', event:'AddressUpdated', result:'The user service saves the new address in the user profile.' },
  { name:'Restaurant', icon:Utensils, request:'PATCH /restaurants/5/menu', action:'Change a menu price', event:'MenuUpdated', result:'The restaurant service stores the new price for the menu item.' },
  { name:'Order', icon:ShoppingBag, request:'POST /orders', action:'Place an order', event:'OrderPlaced', result:'The order service records a pending order. Payment can follow separately.' },
  { name:'Payment', icon:CreditCard, request:'POST /payments', action:'Pay for an order', event:'PaymentSucceeded', result:'On success, the payment service saves the transaction. The order service can then update its own record.' },
]
const platform = ['Eureka', 'Config Server', 'Keycloak', 'Tracing']

export default function FoodDeliveryArchitecture() {
  const [active,choose] = useState(2)
  const route = services[active]
  return (
    <figure className="diagram food-architecture">
      <div className="food-tier" aria-live="polite">{route.action} <code>{route.request}</code></div>
      <ArrowDown size={18} aria-hidden="true" />
      <div className="food-tier food-gateway">Spring Cloud Gateway</div>
      <p className="food-layer-label">Choose a service to trace a request</p>
      <ul className="food-services" aria-label="Services accessed through the gateway">
        {services.map(({name,icon:Icon},i) => (
          <li key={name} data-current={active===i}>
            <button className="food-tier food-service" type="button" aria-pressed={active===i} onClick={()=>choose(i)}>
              <Icon size={20} aria-hidden="true"/>{name} service
            </button>
            <ArrowDown size={14} aria-hidden="true" />
            <div className="food-tier food-database"><Database size={15} aria-hidden="true" /> {name} DB</div>
          </li>
        ))}
      </ul>
      <div className="food-tier food-broker" aria-live="polite">
        <strong>Kafka · {route.event}</strong>
        <div>{route.result}</div>
      </div>
      <p className="food-layer-label">Supporting services</p>
      <ul className="food-platform" aria-label="Supporting services">
        {platform.map((name) => <li className="food-tier" key={name}>{name}</li>)}
      </ul>
      <div className="food-tier food-deploy">Docker · Kubernetes · Jenkins CI/CD</div>
      <figcaption>The client sends a request through the gateway. Each service writes to its own database and can publish an event through Kafka. The paths and events are illustrative.</figcaption>
    </figure>
  )
}
