import React from "react";

export const Team = (props) => {
  return (
    <div id="team" className="text-center">
      <div className="container">
        <div className="col-md-8 col-md-offset-2 section-title">
          <h2>Nuestro equipo</h2>
          <p>
            Somos L & L uniformes, una empresa familiar con más de 20 años de
            experiencia en el sector de la confección y distribución de ropa
            laboral e indumentaria publicitaria. Nos especializamos en ofrecer
            soluciones personalizadas para empresas de todos los tamaños,
            brindando un servicio integral que abarca desde el diseño hasta la
            entrega final del producto. 
          </p>
        </div>
        <div id="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-3 col-sm-6 team">
                  <div className="thumbnail">
                    {" "}
                    <img src={d.img} alt="..." className="team-img" />
                    <div className="caption">
                      <h4>{d.name}</h4>
                      <p>{d.job}</p>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
