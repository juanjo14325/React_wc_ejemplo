import React from "react";
import ReactDOM from "react-dom";

const Saludo = () =>{

    return (
        <h1>Hola Mundo</h1>
    )
}

class WcSaludo extends HTMLElement{
    
    constructor(){
        super();
        this.attachShadow({mode: 'open'});
    }
    connectedCallback(){
        ReactDOM.render(<Saludo></Saludo>, this.shadowRoot);
    }
}
window.customElements.define('wc-saludo', WcSaludo);