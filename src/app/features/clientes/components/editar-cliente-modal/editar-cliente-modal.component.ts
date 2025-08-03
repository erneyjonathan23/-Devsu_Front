import { Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import { Cliente } from '../../../models/cliente';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-editar-cliente-modal',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './editar-cliente-modal.component.html',
  styleUrl: './editar-cliente-modal.component.scss'
})
export class EditarClienteModalComponent {
  constructor(
    public dialogRef: MatDialogRef<EditarClienteModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Cliente
  ) { }

  guardar() {
    this.dialogRef.close(this.data);
  }

  cerrar() {
    this.dialogRef.close(null);
  }
}
