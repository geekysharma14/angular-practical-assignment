import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/user.model';

import { UserDetailsComponent } from '../user-details/user-details.component';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
})
export class UsersListComponent implements OnInit {
  // Properties to manage the component's state
  public users: User[] = [];
  public loading: boolean = true;
  public error: string | null = null;

  constructor(
    private userService: UserService, // Injected service for fetching data
    private dialog: MatDialog         // Injected service for opening the modal
  ) {}

  /**
   * Angular lifecycle hook, called once on component initialization.
   * Used to trigger the initial data fetch.
   */
  ngOnInit(): void {
    this.fetchUsers();
  }

  /**
   * Calls the UserService to get all users and handles
   * the loading, success, and error states.
   */
  fetchUsers(): void {
    this.loading = true; // show loading indicator
    this.error = null; // Clear any previous errors

    //Call the service
    this.userService.getUsers().subscribe({
      next: (usersFromApi) => {
        //SUCCESS: We got the data
        this.users = usersFromApi;
        this.loading = false;
      },
      error: (err) => {
        //ERROR: Something went wrong
        this.error = 'Failed to fetch users. Please try again later.';
        this.loading = false;
        console.error(err); // Log the actual error for debugging
      },
    });
  }

/**
   * Opens the UserDetailsComponent in a modal popup.
   * This method fulfills both Requirement 4 (modal) and 
   * Requirement 5 (dynamic component loading).
   * @param user The user object to pass to the modal.
   */
  openUserDetailsModal(user: User): void {
    // This opens the modal, dynamically loading UserDetailsComponent
    // and passing the 'user' object to it.
    this.dialog.open(UserDetailsComponent, {
      width: '450px',
      data: { user: user }, // Pass the user data to the modal
    });
  }
}
