import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";

actor {
  public type PropertyType = {
    #residential;
    #commercial;
    #agricultural;
  };

  public type PropertyCategory = {
    #apartment;
    #villa;
    #office;
    #land;
    #studio;
    #penthouse;
    #rowHouse;
  };

  public type PropertyStatus = {
    #available;
    #sold;
    #rented;
  };

  public type Property = {
    id : Nat;
    title : Text;
    propertyType : PropertyType;
    category : PropertyCategory;
    price : Nat;
    location : Text;
    city : Text;
    sqft : Float;
    bhk : Nat;
    bathrooms : Nat;
    parking : Bool;
    description : Text;
    amenities : [Text];
    imageUrls : [Text];
    featured : Bool;
    status : PropertyStatus;
    createdAt : Time.Time;
  };

  module Property {
    public func compare(property1 : Property, property2 : Property) : Order.Order {
      switch (Nat.compare(property1.id, property2.id)) {
        case (#equal) { Int.compare(property1.createdAt, property2.createdAt) };
	      case (order) { order };
      };
    };
  };

  public type Inquiry = {
    id : Nat;
    propertyId : Nat;
    name : Text;
    phone : Text;
    email : Text;
    message : Text;
    preferredDate : Text;
    createdAt : Time.Time;
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    subject : Text;
    message : Text;
    createdAt : Time.Time;
  };

  var nextPropertyId = 1;
  var nextInquiryId = 1;
  var nextContactId = 1;

  let properties = Map.empty<Nat, Property>();
  let inquiries = Map.empty<Nat, Inquiry>();
  let contactSubmissions = Map.empty<Nat, ContactSubmission>();

  public shared ({ caller }) func createProperty(
    title : Text,
    propertyType : PropertyType,
    category : PropertyCategory,
    price : Nat,
    location : Text,
    city : Text,
    sqft : Float,
    bhk : Nat,
    bathrooms : Nat,
    parking : Bool,
    description : Text,
    amenities : [Text],
    imageUrls : [Text],
    featured : Bool,
    status : PropertyStatus,
  ) : async Nat {
    let currentTime = Time.now();
    let propertyId = nextPropertyId;

    let property : Property = {
      id = propertyId;
      title;
      propertyType;
      category;
      price;
      location;
      city;
      sqft;
      bhk;
      bathrooms;
      parking;
      description;
      amenities;
      imageUrls;
      featured;
      status;
      createdAt = currentTime;
    };

    properties.add(propertyId, property);
    nextPropertyId += 1;
    propertyId;
  };

  public query ({ caller }) func getAllProperties() : async [Property] {
    properties.values().toArray().sort();
  };

  public query ({ caller }) func getPropertyById(id : Nat) : async ?Property {
    properties.get(id);
  };

  public shared ({ caller }) func updateProperty(
    id : Nat,
    title : Text,
    propertyType : PropertyType,
    category : PropertyCategory,
    price : Nat,
    location : Text,
    city : Text,
    sqft : Float,
    bhk : Nat,
    bathrooms : Nat,
    parking : Bool,
    description : Text,
    amenities : [Text],
    imageUrls : [Text],
    featured : Bool,
    status : PropertyStatus,
  ) : async () {
    switch (properties.get(id)) {
      case (null) { Runtime.trap("Property not found") };
      case (?existingProperty) {
        let updatedProperty : Property = {
          id;
          title;
          propertyType;
          category;
          price;
          location;
          city;
          sqft;
          bhk;
          bathrooms;
          parking;
          description;
          amenities;
          imageUrls;
          featured;
          status;
          createdAt = existingProperty.createdAt;
        };
        properties.add(id, updatedProperty);
      };
    };
  };

  public shared ({ caller }) func deleteProperty(id : Nat) : async () {
    if (not properties.containsKey(id)) {
      Runtime.trap("Property not found");
    };
    properties.remove(id);
  };

  public shared ({ caller }) func submitInquiry(
    propertyId : Nat,
    name : Text,
    phone : Text,
    email : Text,
    message : Text,
    preferredDate : Text,
  ) : async Nat {
    let currentTime = Time.now();
    let inquiryId = nextInquiryId;

    let inquiry : Inquiry = {
      id = inquiryId;
      propertyId;
      name;
      phone;
      email;
      message;
      preferredDate;
      createdAt = currentTime;
    };

    inquiries.add(inquiryId, inquiry);
    nextInquiryId += 1;
    inquiryId;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };

  public query ({ caller }) func getInquiriesByProperty(propertyId : Nat) : async [Inquiry] {
    let filtered = inquiries.values().filter(
      func(inq) {
        inq.propertyId == propertyId;
      }
    );
    filtered.toArray();
  };

  public shared ({ caller }) func submitContact(
    name : Text,
    email : Text,
    phone : Text,
    subject : Text,
    message : Text,
  ) : async Nat {
    let currentTime = Time.now();
    let contactId = nextContactId;

    let contactSubmission : ContactSubmission = {
      id = contactId;
      name;
      email;
      phone;
      subject;
      message;
      createdAt = currentTime;
    };

    contactSubmissions.add(contactId, contactSubmission);
    nextContactId += 1;
    contactId;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray();
  };

  public query ({ caller }) func verifyAdminPassword(password : Text) : async Bool {
    password == "maha2024";
  };

  public shared ({ caller }) func seedPropertiesIfEmpty() : async () {
    if (properties.size() > 0) {
      return;
    };

    let sampleProperties : [Property] = [
      {
        id = 0;
        title = "Sea View Luxury Apartment";
        propertyType = #residential;
        category = #apartment;
        price = 250;
        location = "Mumbai";
        city = "Mumbai";
        sqft = 1850.0;
        bhk = 3;
        bathrooms = 3;
        parking = true;
        description = "Luxury 3BHK sea view apartment in Mumbai.";
        amenities = ["Pool", "Gym", "Security"];
        imageUrls = ["img1.jpg", "img2.jpg"];
        featured = true;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 1;
        title = "Commercial Space Bandra";
        propertyType = #commercial;
        category = #office;
        price = 85;
        location = "Bandra";
        city = "Mumbai";
        sqft = 1200.0;
        bhk = 0;
        bathrooms = 1;
        parking = true;
        description = "Prime commercial office space in Bandra.";
        amenities = ["Parking", "Security"];
        imageUrls = ["img1.jpg"];
        featured = false;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 2;
        title = "Villa in Pune";
        propertyType = #residential;
        category = #villa;
        price = 180;
        location = "Pune";
        city = "Pune";
        sqft = 3200.0;
        bhk = 4;
        bathrooms = 4;
        parking = true;
        description = "Luxurious 4BHK villa in Pune.";
        amenities = ["Garden", "Pool", "Gym"];
        imageUrls = ["img1.jpg", "img2.jpg"];
        featured = true;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 3;
        title = "Agricultural Land Nashik";
        propertyType = #agricultural;
        category = #land;
        price = 45;
        location = "Nashik";
        city = "Nashik";
        sqft = 87120.0; // 2 acres
        bhk = 0;
        bathrooms = 0;
        parking = false;
        description = "Fertile agricultural land in Nashik.";
        amenities = [];
        imageUrls = ["img1.jpg"];
        featured = false;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 4;
        title = "Studio Apartment Thane";
        propertyType = #residential;
        category = #studio;
        price = 55;
        location = "Thane";
        city = "Thane";
        sqft = 450.0;
        bhk = 1;
        bathrooms = 1;
        parking = false;
        description = "Compact and convenient studio apartment.";
        amenities = ["Security"];
        imageUrls = ["img1.jpg"];
        featured = false;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 5;
        title = "IT Park Office Space";
        propertyType = #commercial;
        category = #office;
        price = 120;
        location = "Hinjewadi Pune";
        city = "Pune";
        sqft = 2500.0;
        bhk = 0;
        bathrooms = 2;
        parking = true;
        description = "Premium IT park office space in Pune.";
        amenities = ["Parking", "Security", "Cafeteria"];
        imageUrls = ["img1.jpg"];
        featured = true;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 6;
        title = "Luxury Penthouse Worli";
        propertyType = #residential;
        category = #penthouse;
        price = 850;
        location = "Worli Mumbai";
        city = "Mumbai";
        sqft = 4500.0;
        bhk = 4;
        bathrooms = 4;
        parking = true;
        description = "Exclusive luxury penthouse with sea view.";
        amenities = ["Pool", "Gym", "Private Lift"];
        imageUrls = ["img1.jpg", "img2.jpg"];
        featured = true;
        status = #available;
        createdAt = Time.now();
      },
      {
        id = 7;
        title = "Row House Nashik";
        propertyType = #residential;
        category = #rowHouse;
        price = 75;
        location = "Nashik";
        city = "Nashik";
        sqft = 1600.0;
        bhk = 3;
        bathrooms = 3;
        parking = true;
        description = "Spacious 3BHK row house in Nashik.";
        amenities = ["Garden", "Parking"];
        imageUrls = ["img1.jpg"];
        featured = false;
        status = #available;
        createdAt = Time.now();
      },
    ];

    for (property in sampleProperties.values()) {
      let newProperty = { property with id = nextPropertyId };
      properties.add(nextPropertyId, newProperty);
      nextPropertyId += 1;
    };
  };
};
