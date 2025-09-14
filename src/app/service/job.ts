import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JobResponse } from '../models/job-response.model';

@Injectable({
  providedIn: 'root',
})
export class Job {
  constructor(private httpClient: HttpClient) {}

  baseUrl = 'https://68c4d533a712aaca2b67411f.mockapi.io/job';

  fetchJobs(): Observable<[JobResponse]> {
    return this.httpClient.get<[JobResponse]>(this.baseUrl);
  }

  saveJob(job: {
    title: string;
    description: string;
    openings: number;
  }): Observable<any> {
    return this.httpClient.post(
      'https://68c4d533a712aaca2b67411f.mockapi.io/job',
      job
    );
  }

  deleteJob(jobId: string): Observable<any> {
    return this.httpClient.delete(`${this.baseUrl}/${jobId}`);
  }
}
