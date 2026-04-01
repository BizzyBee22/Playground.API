using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;


public class User
{
    [BsonId] // tells MongoDB this is the _id field
    [BsonRepresentation(BsonType.ObjectId)] // store as ObjectId but use string in C#
    public string? Id { get; set; }
    public string Name { get; set; } = null!; //makes it a non nullable field
    public string Email { get; set; } = null!;
 
    public int Age { get; set; }
}
