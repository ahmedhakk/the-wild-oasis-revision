export namespace Cabin {
    export interface IDetails {
        id: number | string;
        created_at: string;
        name: string;
        maxCapacity: number;
        regularPrice: number;
        discount: number;
        image: string;
        description: string;
    }
}