# Task-Kit
## Introduction
In one of our projects, we are using client side encryption with zero-knowledge. Each user has its own private/public keypair that is used to do the encryption in the browser. The keypair is loaded into the browser and then used for encrypt and streaming data at the same time using openpgp.js.

## Task
Load the private key into the browser for future decryption usage. If you want to use a different approach (eg. drop the form, changing id's or classes for event binding etc.) - you are free to do so. No data should be send to the server, especially the key!

## Requires
* nvm (suggestion)
* Node.js 22

## Packages used
* OpenPGP 5.11.3
* JQuery 3.7.1
* Bootstrap 5.3.3 (with our colors pre-build)
* NPX 10.x as Server

## Starting the project
```bash
nvm use 22 # can be skipped if node 22 is already installed
./start.sh
```

## Key to use
Private key can be found in ./materials. It is protected with 'test1234'

## End result
The result should look like this:

![End result](.material/target.png)
