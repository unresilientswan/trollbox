# Trollbox
This is a fork of [Trollbox++ v1](https://gitlab.com/1024x2/tbpp). It is currently in development.
The current priority is to clean up the code, in preparation to rewrite the code to TypeScript.
# To-do
- [x] Convert to ESM
- [ ] Clean up the absolute tornado shitstorm that is the code
- [ ] Rewrite to TypeScript
- [ ] Add back in the missing features (such as HTTPS...)
# Usage
Move config.example.ini to config.ini. Set your port in tbpp and then go over to webclient. Set the port there to "same" (without quotes, otherwise everything breaks) and set usehttps to false.

Then start the server with node index.js.
# Things to note
The server crashes when you hit Ctrl+C. This is because the "stop" callback (defined in src/helpers.js) just assumes the variable "socket" exists.
# Special thanks
- [1024x2](https://gitlab.com/1024x2) and phoebe ([@wompscode](https://github.com/wompscode)) (then nekofurball) for the original project
- [jankenpopp](http://jankenpopp.com) and [zombectro](https://zombect.ro/) for creating Windows93 and Trollbox.
- vicky ([@paperluigis](https://github.com/paperluigis)), Khysnik, mewhenthe et al., for creating rmtrollbox.