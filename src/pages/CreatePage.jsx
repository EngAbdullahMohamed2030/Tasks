export default function CreatePage() {
    return (
        <div className="page">
            <div className="vault-acc">
                <img src="/src/assets/Star.svg" alt="star" />
                <span> Free Vault Account</span>
            </div>
            <h2 className="header">Create your account</h2>
            <p className="par">Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault.</p>
            <div className="create">
                <div className="vi">
                    <span className="bta">FULL NAME</span>
                    <div className="put">
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/profile.svg" alt="profile" />
                        </label>
                        <input className="inp" htmlFor="text" placeholder="Sarah Connor"></input>
                    </div>
                </div>
                <div className="vi">
                    <span className="bta">EMAIL</span>
                    <div className="put">
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/letter.svg" alt="email" />
                        </label>
                        <input className="inp" htmlFor="email" placeholder="you@domain.com"></input>
                    </div>
                </div>
                <div className="vi">
                    <span className="bta">PASSWORD</span>
                    <div className="put">
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/bag.svg" alt="password" />
                        </label>
                        <input className="inp" htmlFor="password" placeholder="At least 8 characters"></input>
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/Eye.svg" alt="eye" />
                        </label>
                    </div>
                </div>
                <div className="vi">
                    <span className="bta">CONFIRM PASSWORD</span>
                    <div className="put">
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/bag.svg" alt="confirm password" />
                        </label>
                        <input className="inp" htmlFor="confirm-password" placeholder="Repeat your password"></input>
                        <label htmlFor="full-name" className="">
                            <img className="image" src="/src/assets/Eye.svg" alt="eye" />
                        </label>
                    </div>
                </div>
                <div className="flex items-center gap-2 mt-5">
                    <input type="checkbox" id="terms" className="w-4 h-4 bg-white" />
                    <label htmlFor="terms" className="text-sm text-[#90A1B9]">
                        I agree to LinkVault's
                        <a href="#" className="lin">
                            Terms of Service
                        </a>
                        and
                        <a href="#" className="lin">
                            Privacy Policy
                        </a>
                    </label>
                </div>
                <div className="bte">
                    <img className="para" src="/src/assets/profile.svg" alt="profile" />
                    <button>Create Account</button>
                </div>
                <div>
                    <p className="tst">OR SIGN UP WITH</p>
                </div>
                <div className="flex gap-3">
                    <div className="bete">
                        <img src="/src/assets/google.svg" alt="google" />
                        <button className="para">Google</button>
                    </div>
                    <div className="bete">
                        <img src="/src/assets/github.svg" alt="github" />
                        <button className="para">GitHub</button>
                    </div>
                </div>
                <div className="flex w-full justify-center items-center gap-2 ">
                    <label htmlFor="terms" className="text-sm text-[#90A1B9]">
                        Already have an account?
                        <a href="#" className="text-[#CAD5E2] px-1">
                            Sign In
                        </a>
                    </label>
                    <img className="w-4 h-4" src="/src/assets/row.svg" alt="row" />
                </div>
            </div>
        </div>
    );
}
