const user = {
    name: "John Doe",
    age: 30,
    location: {
        city: "New York",
        country: "USA"
    },
    contact: {
        email: "abcd@gmail.com",
        phone: "0123456789"
    },
    job: {
        title: "Software Engineer",
        company: "Tech Corp"
    }
};

function displayUserInfo(user) {
  const name = user.name;
  const age = user.age;
  const city = user.location?.city;
  const country = user.location?.country;

  const email = user.contact?.email || "unknown";
  const phone = user.contact?.phone || "unknown";
  
  const jobTitle = user.job?.title || "unknown";
  const jobCompany = user.job?.company || "unknown";
  return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${jobTitle} at ${jobCompany}, and can be contacted via ${email} or ${phone}.`;
}
console.log(displayUserInfo(user));