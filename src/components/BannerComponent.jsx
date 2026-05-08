import { Banner } from "flowbite-react";

export default function BannerComponent() {
    return (
        <Banner>
            <div className="flex w-full flex-col justify-between border-b border-green-200 bg-green-50 p-4 md:flex-row dark:border-green-600 dark:bg-green-700">
                <div className="mb-4 md:mb-0 md:mr-4">
                    <h2 className="mb-1 text-base font-semibold text-green-900 dark:text-white">Carbon Intensity API</h2>
                    <p className="flex items-center text-sm font-normal text-white dark:text-white">
                        An app to track carbon intensity in real time, helping you stay aware and care more about the environment.
                    </p>
                </div>
            </div>
        </Banner >
    );
}