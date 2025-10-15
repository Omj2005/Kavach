import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  return (
    <form className="space-y-4">
      <h2 className="text-2xl font-bold text-center">Sign Up</h2>
      <Input placeholder="First Name" />
      <Input placeholder="Last Name" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="tel" placeholder="Phone Number" />
      <Button className="w-full">Sign Up</Button>
    </form>
  );
}
