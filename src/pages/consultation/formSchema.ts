import { z } from 'zod'

export const consultationSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a phone number."),
  city: z.string().min(2, "Please tell us your city."),
  projectType: z.string().min(1, "Please choose a project type."),
  propertyType: z.string().min(1, "Please choose a property type."),
  area: z.string().min(1, "Please share an approximate area."),
  budget: z.string().min(1, "Please select an investment range."),
  start: z.string().min(1, "Please select a preferred start date."),
  style: z.string().min(1, "Please select a style direction."),
  servicesNeeded: z.string().min(1, "Please select a service."),
  source: z.string().min(1, "Please choose an option."),
  description: z.string().min(20, "Please share a little more about your project."),
  consent: z.boolean().refine((value) => value, "Please agree to be contacted."),
});

export type ConsultationValues = z.infer<typeof consultationSchema>;

export const consultationSteps: Array<Array<keyof ConsultationValues>> = [
  ["city", "projectType"],
  ["propertyType", "area", "servicesNeeded"],
  ["style", "description"],
  ["budget", "start"],
  ["name", "email", "phone", "source", "consent"],
];
