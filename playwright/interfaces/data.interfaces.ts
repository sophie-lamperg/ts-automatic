export interface TimeDifference {
  actualTime: string;
  expectedTime: string;
  maxMinutesDifference?: number;
}

export interface TopMenu {
  item: string;
  subItem?: string;
}

export type topMenuItems = 'Home' | 'Browse' | 'Dashboard' | 'My Calendar' | 'World Map';

export interface User {
  email: string;
  name: string;
  password: string;
  userId?: string;
}

export interface DateRange {
  firstSelectedDay: number;
  lastSelectedDay: number;
  month: string;
}

export type menuItems = 'Home' | 'Signup / Login' | 'Products' | 'Logout' | ' Delete Account' | 'Contact us' | 'Test Cases';

export type accountPageHeadings = 'Account Deleted!' | 'Account Created!';

export interface Products {
  id: number;
  name: string;
  price: number;
  brand: string;
  category: string;
}
export interface ErrorResponse {
  responseCode: number;
  message: string;
}
