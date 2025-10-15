import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AppComponent } from '../app.component';
import Swal from 'sweetalert2';
//Funcionamiento del TostrService
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/app/environment/environment';
//Servicio Axios Usuarios
import { IUsuario } from '../models/iuser';
import { UsuariosService } from '../services/usuarios.service';
import { ILogin } from '../models/login';
//Importación de UUID
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup = new FormGroup({});
  model: any = {};
  appName: any;
  identificadorUnico: string = '';
  verContrasenia: boolean = false;
  listaUsuarios: IUsuario[] = [];
  id: string = '';
  ocultarForm:boolean=false;
  constructor(
    private fb: FormBuilder,
    //Funcionamiento del TostrService
    private toastrService: ToastrService,
    private titleService: Title,
    private usuariosService: UsuariosService,
    private appComponent: AppComponent
  ) { }

  async ngOnInit() {
    this.CreateLoginForm();
    const body = document.getElementsByTagName('body')[0];
    body.classList.add('login-page');
    this.titleService.setTitle('Iniciar Sesión');
    this.VerificarIdentificadorUnico();
  }

  VerificarIdentificadorUnico() {
    let nuevoIdentificador: string = localStorage.getItem('identificadorUnico') ?? uuidv4();
    localStorage.setItem('identificadorUnico', nuevoIdentificador);
    this.identificadorUnico = nuevoIdentificador;
  }

  CreateLoginForm() {
    this.loginForm = this.fb.group({
      usuario: ['', [Validators.required]],
      contrasenia: ['', [Validators.required]],
    });
  }

  async iniciarSesion() {
    let swalInstance: any;
    try {
      if (this.loginForm.valid) {
        swalInstance = Swal.fire({
          title: 'Verificando credenciales...',
          text: 'Por favor, espere mientras se procesa la solicitud.',
          icon: 'info',
          showConfirmButton: false,
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
        this.usuariosService
          .verificarUsuario(
            this.loginForm.value.usuario,
            //Convertir a Base64
            (this.loginForm.value.contrasenia = btoa(
              this.loginForm.value.contrasenia
            ))
          )
          .subscribe((respuesta: ILogin) => {
            if (respuesta.data.status == 200) {
                //Guardar en Local Storage
                this.toastrService.success('Correcto');
                this.ocultarForm = true;
                if (respuesta.guardarData == 0)
                  localStorage.setItem(
                    'Access-Token',
                    respuesta.data.access_token
                  );
                else this.setGuardarData(respuesta.data);

                //window.location.href = respuesta.urlRedireccion;
            } else {
              this.toastrService.error(
                respuesta.data.message,
                'Error al iniciar sesión'
              );
            }
          },error=>{
            this.toastrService.error("Error en la autenticación");
          });
      } else {
        this.appComponent.validateAllFormFields(this.loginForm);
        this.toastrService.error(
          'No se llenaron todos los campos necesarios.',
          'Error al iniciar sesión'
        );
      }
    } catch (error) {
      if (error instanceof Error) {
        this.toastrService.error('Error al iniciar sesión', error.message);
      } else {
        this.toastrService.error(
          'Error al iniciar sesión',
          'Solicitar soporte al departamento de TI.'
        );
      }
    } finally {
      if (swalInstance) {
        setTimeout(() => {
          swalInstance.close();
        }, 1000);
      }
    }
  }

  cambiarVisibilidadContrasenia() {
    this.verContrasenia = !this.verContrasenia;
  }

  setGuardarData(data: any, prefix: string = 'user_'): void {
    Object.keys(data).forEach((key) => {
      const storageKey = `${prefix}${key}`;
      if (key === 'access_token' || key === 'token') {
        localStorage.setItem('user_access_token', data[key]);
      } else {
        localStorage.setItem(storageKey, data[key]);
      }
    });
  }
}
