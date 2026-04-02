import User from '#models/user'

export default async function () {
  const user = new User()
  user.fullName = 'jibon'
  user.email = 'jibonhossen.dev@gmail.com'
  user.password = 'mypass24'
  
  await user.save()
  console.log('User created successfully:', user.email)
}
