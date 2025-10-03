import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faOpencart } from '@fortawesome/free-brands-svg-icons';
import { faCloudArrowDown } from '@fortawesome/free-solid-svg-icons';

const iconMap = {
  "fa fa-opencart": faOpencart,
  "fa fa-cloud-download": faCloudArrowDown,}
  
export const Services = (props) => {
  return (
    <div id="services" className="text-center">
      <div className="container">
        <div className="section-title">
          <h2>Nuestros Servicios</h2>
          <p>
            Como empresa familiar con más de 20 años de experiencia en el sector de la
            confección y distribución de ropa laboral e indumentaria publicitaria,
            ofrecemos una amplia gama de servicios personalizados para satisfacer
            las necesidades de nuestros clientes. Nos especializamos en la creación
            de uniformes corporativos, ropa de trabajo y prendas promocionales,
            brindando soluciones integrales que abarcan desde el diseño hasta la
            entrega final del producto. Nuestro compromiso con la calidad, la
            atención al cliente y la adaptabilidad nos permite trabajar con
            empresas de todos los tamaños, garantizando siempre resultados que
            superan las expectativas.
          </p>
          <p>
            Entre nuestros servicios destacan:
            <ul>
              <li>Diseño personalizado de uniformes y ropa laboral</li>
              <li>Estampado y bordado de logotipos y diseños</li>
              <li>Asesoramiento en selección de materiales y tallas</li>
              <li>Producción y entrega rápida y eficiente</li>
              <li>Atención al cliente personalizada y soporte post-venta</li>
            </ul>
          </p>
          <p>
            Estamos aquí para ayudarte a proyectar la imagen profesional de tu
            empresa a través de prendas de alta calidad y diseño atractivo.
          </p>
        </div>
        <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-3">
                  {" "}
                  <i className={d.icon}></i>
                  <div className="service-desc">
                     <span className="service-icon">
                    <FontAwesomeIcon icon={iconMap[d.icon]} size="3x" />
                     </span>
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
