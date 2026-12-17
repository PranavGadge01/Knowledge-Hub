import { ArrowDown, Database } from 'lucide-react'
import './food-delivery-architecture.css'

const services = ['User', 'Restaurant', 'Order', 'Payment']
const platform = ['Eureka', 'Config Server', 'Keycloak', 'Tracing']

export default function FoodDeliveryArchitecture() {
  return (
    <figure className="diagram food-architecture">
      <div className="food-tier">Client application</div>
      <ArrowDown size={18} aria-hidden="true" />
      <div className="food-tier food-gateway">Spring Cloud Gateway</div>
      <p className="food-layer-label">Gateway routing</p>
      <ul className="food-services" aria-label="Services accessed through the gateway">
        {services.map((name) => (
          <li key={name}>
            <div className="food-tier food-service">{name} service</div>
            <ArrowDown size={14} aria-hidden="true" />
            <div className="food-tier food-database"><Database size={15} aria-hidden="true" /> Own database</div>
          </li>
        ))}
      </ul>
      <div className="food-tier food-broker">Kafka · Event communication</div>
      <p className="food-layer-label">Supporting services</p>
      <ul className="food-platform" aria-label="Supporting services">
        {platform.map((name) => <li className="food-tier" key={name}>{name}</li>)}
      </ul>
      <div className="food-tier food-deploy">Docker · Kubernetes · Jenkins CI/CD</div>
      <figcaption>Proposed food-delivery architecture. The gateway directs client requests to services, each service owns its data, and services can communicate through Kafka. Supporting connections are simplified.</figcaption>
    </figure>
  )
}
