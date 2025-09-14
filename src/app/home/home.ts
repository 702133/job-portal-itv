import { Component, OnInit } from '@angular/core';
import { Job } from '../service/job';
import { JobResponse } from '../models/job-response.model';
import { NgFor, NgIf } from '@angular/common';
import { Loader } from '../loader/loader';

@Component({
  selector: 'app-home',
  imports: [NgFor, Loader, NgIf],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(private jobService: Job) {}

  jobs: Array<JobResponse> = [];
  isLoading: boolean = false;

  ngOnInit() {
    this.isLoading = true;

    this.jobService.fetchJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        alert('Error while fetching jobs');
      },
    });
  }


  handleDelete(jobId: string) {
    this.isLoading = true;
    this.jobService.deleteJob(jobId).subscribe({
      next: (data) => {
        this.jobs = this.jobs.filter((job) => {
          return job.id != jobId;
        });
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    })
  }

}
