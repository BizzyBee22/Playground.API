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
            var connectionString = Environment.GetEnvironmentVariable("MONGO_URI");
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

       

    }
}


  