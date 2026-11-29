// Shared between the privacy policy and the account deletion page so the
// two always describe exactly the same set of deleted data.
export function DeletedDataList() {
  return (
    <ul>
      <li>
        Your account: name, email address, phone number, profile photo, user ID
        and sign-in credentials
      </li>
      <li>
        All location data: SOS and alert locations, journey locations, live
        location sharing sessions and your entire location history
      </li>
      <li>
        Guardian links, invite codes and invite requests — linked guardians
        immediately lose access to your data
      </li>
      <li>Your saved emergency contacts</li>
      <li>Your alerts, journeys and settings history</li>
      <li>Your device notification tokens</li>
    </ul>
  );
}
