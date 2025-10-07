import React, { Component } from 'react';
import Login from './login';
import Registro from './registro';
import Pelicula from './formPeliculas';
import Calificaciones from './calificaciones';

export default class Menu extends Component {
    state = {
        muestraLogin: true,
        muestraregistro: false,
        muestraPelicula: false,
        muestraCalificaciones: false,
        token: ""
    };

    navegararegistro = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: true,
            muestraPelicula: false,
            muestraCalificaciones: false
        });
    };

    navegararlogin = () => {
        this.setState({
            muestraLogin: true,
            muestraregistro: false,
            muestraPelicula: false,
            muestraCalificaciones: false
        });
    };

    navegarapelicula = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: false,
            muestraPelicula: true,
            muestraCalificaciones: false
        });
    };

    navegaracalificaciones = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: false,
            muestraPelicula: false,
            muestraCalificaciones: true
        });
    };

    salir = () => {
        this.setState({
            token: "",
            muestraLogin: true,
            muestraregistro: false,
            muestraPelicula: false,
            muestraCalificaciones: false
        });
    };

    render() {
        if (this.state.muestraLogin) {
            return (
                <Login
                    onLoginSuccess={(token) => {
                        this.setState({ token });
                        this.navegarapelicula(); // Después de login, vamos a Película
                    }}
                    onIrRegistro={this.navegararegistro}
                />
            );
        }
        if (this.state.muestraregistro) {
            return <Registro muestralogin={this.navegararlogin} />;
        }
        if (this.state.muestraPelicula) {
            return <Pelicula onSalir={this.salir} onIrCalificaciones={this.navegaracalificaciones} />;
        }
        if (this.state.muestraCalificaciones) {
            return <Calificaciones onSalir={this.salir} onIrPelicula={this.navegarapelicula} />;
        }
        return null;
    }
}

