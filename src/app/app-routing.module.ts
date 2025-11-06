import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UsersListComponent } from './components/users-list/users-list.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';

const routes: Routes = [
  //Route for displaying the list of users
  {
    path: 'users',
    component: UsersListComponent,
  },

  //Route for displaying details for a *single* user
  // The :id part is a dynamic parameter
  {
    path: 'user/:id',
    component: UserDetailsComponent,
  },

  //A default route to redirect empty paths to /users
  {
    path: '',
    redirectTo: '/users',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
