
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SiteFooter } from "@/components/safenet/SiteFooter";

export default function NgoAuth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <Card className="w-full max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold tracking-tight">NGO Portal</CardTitle>
            <CardDescription className="text-lg">
              {isLogin ? "Login to your account" : "Register your organization"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLogin ? <LoginForm /> : <RegisterForm />}
            <p className="text-center text-sm text-muted-foreground mt-6">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button onClick={() => setIsLogin(!isLogin)} className="underline">
                {isLogin ? "Sign up" : "Login"}
              </button>
            </p>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}

function LoginForm() {
  return (
    <form className="space-y-4 max-w-sm mx-auto">
      <div className="space-y-2">
        <Label htmlFor="login-email">Email</Label>
        <Input id="login-email" type="email" placeholder="m@example.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="login-password">Password</Label>
        <Input id="login-password" type="password" required />
      </div>
      <Button type="submit" className="w-full">Sign In</Button>
      <div className="text-center">
        <a href="#" className="text-sm text-blue-500 hover:text-blue-800">Forgot Password?</a>
      </div>
    </form>
  );
}

function RegisterForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="ngo-name">NGO Name</Label>
          <Input id="ngo-name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reg-number">Registration Number</Label>
          <Input id="reg-number" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-person">Contact Person Name</Label>
          <Input id="contact-person" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ngo-type">Type of NGO</Label>
          <Select>
            <SelectTrigger id="ngo-type">
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Trust">Trust</SelectItem>
              <SelectItem value="Society">Society</SelectItem>
              <SelectItem value="Section 8 Company">Section 8 Company</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="focus-area">Focus Area</Label>
           <Select>
            <SelectTrigger id="focus-area">
              <SelectValue placeholder="Select Area" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Education">Education</SelectItem>
                <SelectItem value="Health">Health</SelectItem>
                <SelectItem value="Women Safety">Women Safety</SelectItem>
                <SelectItem value="Disaster Relief">Disaster Relief</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm-password">Confirm Password</Label>
          <Input id="confirm-password" type="password" required />
        </div>
      </div>
      <Button type="submit" className="w-full">Register</Button>
    </form>
  );
}
