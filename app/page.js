import Image from "next/image";

export default function Home() {
  return (
    <body class="bg-white text-slate-800 antialiased">
<h3 class="text-2xl font-semibold">Contact</h3>
<p class="mt-2 text-slate-500">Interested in working together? Send a message and I’ll get back within a few days.</p>


<div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
<form class="bg-white p-6 rounded-lg shadow" onsubmit="return submitContact(event)">
<div class="grid grid-cols-1 gap-4">
<input id="name" placeholder="Your name" required minlength="3" class="w-full border rounded-md px-3 py-2" />
<input id="email" type="email" placeholder="you@example.com" required class="w-full border rounded-md px-3 py-2" />
<input id="subject" placeholder="Subject" class="w-full border rounded-md px-3 py-2" />
<textarea id="message" placeholder="Message (10+ chars)" required minlength="10" class="w-full border rounded-md px-3 py-2 h-28"></textarea>


<div class="flex items-center justify-between">
<button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded-md">Send message</button>
<div class="text-sm text-slate-400">Or email: <a href="mailto:youremail@example.com" class="text-indigo-600">youremail@example.com</a></div>
</div>
</div>
</form>


<div class="bg-white p-6 rounded-lg shadow">
<h4 class="font-semibold">Other ways to reach me</h4>
<ul class="mt-4 space-y-2 text-sm text-slate-600">
<li>LinkedIn: <a href="#" class="text-indigo-600">/yourprofile</a></li>
<li>GitHub: <a href="#" class="text-indigo-600">/yourhandle</a></li>
<li>Twitter: <a href="#" class="text-indigo-600">@you</a></li>
</ul>


<div class="mt-6">
<h5 class="text-sm font-medium text-slate-500">Location</h5>
<p class="text-sm text-slate-600">Ranchi, Jharkhand, India</p>
</div>
</div>
</div>
</section>
</main>


<!-- Footer -->
<footer class="border-t">
<div class="content-max mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
<div class="text-sm text-slate-500">© <span id="year"></span> Your Name. All rights reserved.</div>
<div class="text-sm text-slate-500">Built with ❤️ using Tailwind CSS</div>
</div>
</footer>
</div>






  );
}
