import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Job } from '../service/job';
import { Loader } from '../loader/loader';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-job',
  imports: [CommonModule, ReactiveFormsModule, Loader, NgIf],
  templateUrl: './create-job.html',
  styleUrl: './create-job.css',
})
export class CreateJob {
  jobForm: any;
  isLoading: boolean = false;

  constructor(private jobService: Job, private router: Router) {
    this.jobForm = new FormGroup({
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      openings: new FormControl(1, [Validators.required, Validators.min(1)]),
    });
  }

  handleSubmit() {
    if (!this.jobForm.valid) {
      alert('Details invalid');
    } else {
      this.isLoading = true;
      this.jobService.saveJob(this.jobForm.value).subscribe({
        next: (data) => {
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: () => {
          alert('Error while creating job');
        },
      });
    }
  }
}
