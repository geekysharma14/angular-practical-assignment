import { Component, Inject, OnInit, Optional } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/user.model';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
})
export class UserDetailsComponent implements OnInit {
  public user: User | null = null;
  public loading: boolean = true;
  public error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,

    // @Optional() means "this might not be provided" (e.g., when used as a route)
    @Optional() public dialogRef: MatDialogRef<UserDetailsComponent>,
    // This @Inject decorator is how we receive the 'data' we passed in dialog.open()
    @Optional() @Inject(MAT_DIALOG_DATA) public data: { user: User }
  ) {}

  ngOnInit(): void {
    // This component can be loaded in two ways: as a modal or as a route.
    // We must check if data was passed in (modal) before trying to fetch
    // from the route.
    if (this.data && this.data.user) {
      // CASE 1: Component is in a modal. Use the data passed to it.
      this.user = this.data.user;
      this.loading = false;
    } else {
      //CASE 2: No data passed in, so we must be on a route. Fetch data via URL.
      const id = this.route.snapshot.paramMap.get('id');

      if (id) {
        /**
         * Fetches user data from the service based on an ID.
         */
        this.userService.getUserById(id).subscribe({
          next: (userFromApi) => {
            this.user = userFromApi;
            this.loading = false;
          },
          error: (err) => {
            this.error = 'Failed to fetch user details.';
            this.loading = false;
            console.error(err);
          },
        });
      }
    }
  }

  //This method is only called by the "Close" button in the modal
  closeModal(): void {
    if (this.dialogRef) {
      this.dialogRef.close();
    }
  }
}
