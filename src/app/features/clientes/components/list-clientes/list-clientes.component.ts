import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../../services/cliente.service';
import { Cliente } from '../../../models/cliente';
import { ResponseWrapper } from '../../../../shared/wrappers/response-wrapper';
import { EditarClienteModalComponent } from '../editar-cliente-modal/editar-cliente-modal.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-clientes',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  templateUrl: './list-clientes.component.html',
  styleUrls: ['./list-clientes.component.scss']
})
export class ListClientesComponent implements OnInit {
  clientes: Cliente[] = [];

  constructor(private clienteService: ClienteService, private dialog: MatDialog) {
  }

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.clienteService.getAll().subscribe((response: ResponseWrapper<Cliente[]>) => {
      if (response.succeeded) {
        this.clientes = response.data;
      }
    });
  }

  abrirEditarModal(cliente: Cliente) {
    const dialogRef = this.dialog.open(EditarClienteModalComponent, {
      width: '400px',
      data: { ...cliente }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.clienteService.update(result.personaId, result).subscribe(() => {
          this.cargarClientes();
        });
      }
    });
  }

  eliminarCliente(cliente: Cliente) {
    Swal.fire({
      title: '¿Está seguro?',
      text: "¡No podrá revertir esta acción!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.clienteService.delete(cliente.personaId).subscribe(() => {
          Swal.fire('Eliminado', 'El cliente ha sido eliminado.', 'success');
          this.cargarClientes();
        }, error => {
          Swal.fire('Error', 'No se pudo eliminar el cliente.', 'error');
        });
      }
    });
  }
}