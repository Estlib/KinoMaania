export interface UserSummary {
    id: string
    UserName: string
    EmailAddress: string
    UserStatus: string
}
export interface User extends UserSummary {
    SignupDate: string
    UserCollectionID: string | null
    ReviewListID: string | null
}
export interface USerRegister {
    UserName: string
    EmailAddress: string
    UserStatus: string | null
    SignupDate: 

}