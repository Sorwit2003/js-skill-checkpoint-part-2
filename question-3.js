// เริ่มเขียนโค้ดตรงนี้

async function getUsers() {
    try {

      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      const data = await response.json();
  
      const filteredUsers = data.filter(function(user) {
        return user.name.length > 17;
      });
  
      const userNames = filteredUsers.map(function(user) {
        return user.name;
      });
  
      console.log(userNames.join(', '));
  
    } catch (error) {
      console.log('Something went wrong:', error.message);
    }
  }
  
  getUsers();
  