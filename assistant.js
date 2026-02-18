const environmentInfo = {
    platform: process.platform,
    nodeVersion: process.nodeVersion,
    currentTime: new Date().toLocaleTimeString()

};

console.log("Iam running on: "+ environmentInfo.platform);
console.log("My node25 version is: "+ environmentInfo.nodeVersion);
console.log("The time is: "+ environmentInfo.currentTime);