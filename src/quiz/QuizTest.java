package quiz;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public class QuizTest {

    public static void main(String[] args) throws Exception {

        System.setProperty("webdriver.chrome.driver",
                "D:\\Eclipse\\chromedriver-win32\\chromedriver.exe");

        ChromeOptions options = new ChromeOptions();
        options.addArguments("--remote-allow-origins=*");
        options.addArguments("--start-maximized");

        WebDriver driver = new ChromeDriver(options);

        driver.get("file:///C:/Users/hp/Desktop/intern/FrugalSE/QuizAutomation/web/index.html");

        System.out.println(driver.getCurrentUrl());
        System.out.println(driver.getTitle());

        Thread.sleep(5000);

        driver.findElement(By.tagName("button")).click();

        Thread.sleep(3000);
        driver.quit();
    }
}
