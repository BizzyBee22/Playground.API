using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;



namespace Playground.API.Controllers
{
    
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
      // Connecting to my database
      private readonly IMongoCollection<User> _users;
      public ProductsController()
        {
            var connectionString = "mongodb+srv://hyperdaze6_db_user:Br1g1dM3tuh@playgrounddemo.iolbl05.mongodb.net/?appName=PlaygroundDemo";
            var client = new MongoClient(connectionString);
            var database = client.GetDatabase("testdb");
            _users = database.GetCollection<User>("users");
        }

        // POST: api/products
        [HttpPost]
        public IActionResult AddUser([FromBody] User user)
        {
            _users.InsertOne(user);

            return Ok(user);
        }

        // GET: api/products
        [HttpGet]
        public IActionResult GetUsers()
        {
            var users = _users.Find(user => true).ToList();
            return Ok(users);
        }

        // UPDATE user
    [HttpPut("{id}")]
    public IActionResult UpdateUser(string id, [FromBody] User updatedUser)
    {
        var existingUser = _users.Find(u => u.Id == id).FirstOrDefault();

        if (existingUser == null)
        {
            return NotFound();
        }

     updatedUser.Id = existingUser.Id;
      _users.ReplaceOne(u => u.Id == id, updatedUser);

    return Ok(updatedUser);}

    // DELETE user
    [HttpDelete("{id}")]
    public IActionResult DeleteUser(string id)
    {
       var existingUser = _users.Find(u => u.Id == id).FirstOrDefault();
       if (existingUser == null)
           return NotFound();

      _users.DeleteOne(u => u.Id == id);

      return Ok(new { message = "User deleted successfully", id });
}

}
      

    }


