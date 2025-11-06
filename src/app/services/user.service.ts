import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../user.model';

/**
 * Service responsible for all API interactions
 * related to user data.
 */
@Injectable({
  providedIn: 'root',
})
export class UserService {
  // Base URL for the external API
  private apiUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}
  /**
   * Fetches the complete list of all users.
   * @returns An Observable stream of a User array.
   */
  // 2. Method to get ALL users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  /**
   * Fetches a single user by their unique ID.
   * @param id The ID of the user to fetch.
   * @returns An Observable stream of a single User.
   */
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`);
  }
}
