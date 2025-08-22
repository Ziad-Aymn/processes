import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Process {
  id: number;
  title: string;
  createdBy: string;
  date: string;
  status: 'Not Started Yet' | 'Completed' | 'In Progress';
}

@Component({
  selector: 'app-processes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './processes.component.html',
  styleUrl: './processes.component.css'
})
export class ProcessesComponent {
    processes: Process[] = [];

  constructor() { }

  ngOnInit(): void {
    // دي الداتا بس static اربط انتا يايوسف  ب ال API
    this.processes = [
      { id: 1, title: 'Fulstack Developer', createdBy: 'ziad ', date: '17/11/2024', status: 'Not Started Yet' },
      { id: 2, title: 'Fulstack Developer', createdBy: 'ziad ', date: '17/11/2024', status: 'Completed' },
      { id: 3, title: 'Fulstack Developer', createdBy: 'ziad ', date: '17/11/2024', status: 'Not Started Yet' },
      { id: 4, title: 'Fulstack Developer', createdBy: 'ziad ', date: '17/11/2024', status: 'In Progress' },
      
    ];
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Not Started Yet':
        return 'not-started';
      case 'Completed':
        return 'completed';
      case 'In Progress':
        return 'in-progress';
      default:
        return '';
    }
  }

  addNewProcess(): void {
    console.log('Adding new process...');
  }

  editProcess(process: Process): void {
    console.log('Editing process:', process);
  }

  deleteProcess(id: number): void {
    console.log('Deleting process with ID:', id);
  }

  viewProcess(process: Process): void {
    console.log('Viewing process details:', process);
  }

}


