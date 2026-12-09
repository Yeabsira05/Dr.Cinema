export type Cinema = {
  id: number;
  name: string;
  address: string | null;
  city: string | null;
  phone: string | null;
  website: string | null;
  description: string | null;
  //googleMap: string | null; //can be added later, only one cinema has it set and it is a HTML Iframe.
};
