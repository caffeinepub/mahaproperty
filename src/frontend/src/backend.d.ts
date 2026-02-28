import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Property {
    id: bigint;
    bhk: bigint;
    status: PropertyStatus;
    title: string;
    featured: boolean;
    propertyType: PropertyType;
    imageUrls: Array<string>;
    city: string;
    createdAt: Time;
    sqft: number;
    description: string;
    amenities: Array<string>;
    category: PropertyCategory;
    bathrooms: bigint;
    price: bigint;
    parking: boolean;
    location: string;
}
export type Time = bigint;
export interface ContactSubmission {
    id: bigint;
    subject: string;
    name: string;
    createdAt: Time;
    email: string;
    message: string;
    phone: string;
}
export interface Inquiry {
    id: bigint;
    name: string;
    createdAt: Time;
    propertyId: bigint;
    email: string;
    message: string;
    preferredDate: string;
    phone: string;
}
export enum PropertyCategory {
    studio = "studio",
    villa = "villa",
    penthouse = "penthouse",
    land = "land",
    apartment = "apartment",
    office = "office",
    rowHouse = "rowHouse"
}
export enum PropertyStatus {
    rented = "rented",
    sold = "sold",
    available = "available"
}
export enum PropertyType {
    commercial = "commercial",
    agricultural = "agricultural",
    residential = "residential"
}
export interface backendInterface {
    createProperty(title: string, propertyType: PropertyType, category: PropertyCategory, price: bigint, location: string, city: string, sqft: number, bhk: bigint, bathrooms: bigint, parking: boolean, description: string, amenities: Array<string>, imageUrls: Array<string>, featured: boolean, status: PropertyStatus): Promise<bigint>;
    deleteProperty(id: bigint): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllProperties(): Promise<Array<Property>>;
    getInquiriesByProperty(propertyId: bigint): Promise<Array<Inquiry>>;
    getPropertyById(id: bigint): Promise<Property | null>;
    seedPropertiesIfEmpty(): Promise<void>;
    submitContact(name: string, email: string, phone: string, subject: string, message: string): Promise<bigint>;
    submitInquiry(propertyId: bigint, name: string, phone: string, email: string, message: string, preferredDate: string): Promise<bigint>;
    updateProperty(id: bigint, title: string, propertyType: PropertyType, category: PropertyCategory, price: bigint, location: string, city: string, sqft: number, bhk: bigint, bathrooms: bigint, parking: boolean, description: string, amenities: Array<string>, imageUrls: Array<string>, featured: boolean, status: PropertyStatus): Promise<void>;
    verifyAdminPassword(password: string): Promise<boolean>;
}
