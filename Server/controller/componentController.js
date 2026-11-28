import Component from "../models/componentModel.js";
import User from "../models/userModel.js";
import path from "path";
import fs from "fs";
import { execSync } from "child_process";

/* =========================
   SAVE COMPONENT
========================= */
export const saveComponents = async (req, res) => {
  try {
    const { name, code, props } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        message: "Name and code are required",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    //  Check duplicate (same user)
    const existing = await Component.findOne({
      name,
      owner: req.userId,
    });

    if (existing) {
      return res.status(400).json({
        message: "You already have a component with this name",
      });
    }

    const component = await Component.create({
      name,
      code,
      props,
      owner: req.userId,
      visibility: "private",
    });

    return res.status(200).json(component);
  } catch (error) {
    return res.status(500).json({
      message: `Failed to save component: ${error.message}`,
    });
  }
};

/* =========================
   PUBLISH COMPONENT
========================= */

export const publishComponent = async (req, res) => {
  try {
    const { componentID } = req.body;

    // Validate component ID
    if (!componentID) {
      return res.status(400).json({
        success: false,
        message: "Component ID is required.",
      });
    }

    // Check admin access
    const user = await User.findById(req.userId);

    if (!user || user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admins can publish components.",
      });
    }

    // Find component
    const component = await Component.findById(componentID);

    if (!component) {
      return res.status(404).json({
        success: false,
        message: "Component not found.",
      });
    }

    // Normalize and validate component name
    const componentName = component.name?.trim();

    if (
      !componentName ||
      !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(componentName)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid component name. Use a valid name like ActivityFeed.",
      });
    }

    // Validate component source code
    if (
      typeof component.code !== "string" ||
      !component.code.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Component source code is empty.",
      });
    }

    // Resolve library directory
    const libPath = path.resolve(process.cwd(), "../Liberary");

    const srcPath = path.join(libPath, "src");
    const componentsPath = path.join(srcPath, "components");
    const componentDir = path.join(componentsPath, componentName);
    const componentFile = path.join(
      componentDir,
      `${componentName}.jsx`
    );
    const indexFile = path.join(srcPath, "index.js");
    const distPath = path.join(libPath, "dist");

    console.log("Working directory:", process.cwd());
    console.log("Library directory:", libPath);
    console.log("Publishing component:", componentName);

    // Ensure required directories and files exist
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Source directory not found: ${srcPath}`);
    }

    if (!fs.existsSync(indexFile)) {
      throw new Error(`Entry file not found: ${indexFile}`);
    }

    // Create component directory
    fs.mkdirSync(componentDir, { recursive: true });

    // Write component source
    fs.writeFileSync(componentFile, component.code.trim() + "\n", "utf8");

    // Read existing exports
    let indexContent = fs.readFileSync(indexFile, "utf8");

    const escapeRegex = (value) =>
      value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const escapedName = escapeRegex(componentName);

    // Remove malformed exports for this component.
    // This also removes paths containing accidental spaces.
    const exportPattern = new RegExp(
      `^\\s*export\\s*\\{\\s*${escapedName}\\s*\\}\\s*from\\s*["']\\.\\/components\\/[^"']*["'];?\\s*$`,
      "gm"
    );

    indexContent = indexContent.replace(exportPattern, "");

    // Remove excessive blank lines left by cleanup
    indexContent = indexContent.replace(/\n{3,}/g, "\n\n").trim();

    // Add one correct export
    const exportLine =
      `export { ${componentName} } from "./components/${componentName}/${componentName}.jsx";`;

    indexContent += `\n${exportLine}\n`;

    fs.writeFileSync(indexFile, indexContent, "utf8");

    // Build package
    console.log("Building component library...");

    // Do not publish if the build fails
    execSync("npm run build", {
      cwd: libPath,
      stdio: "inherit",
    });

    // Update package version
    console.log("Updating package version...");

    execSync("npm version patch --no-git-tag-version", {
      cwd: libPath,
      stdio: "inherit",
    });

    // Publish package to npm
    console.log("Publishing package to npm...");

    execSync("npm publish --access public", {
      cwd: libPath,
      stdio: "inherit",
    });

    // Update component status after successful publishing
    component.name = componentName;
    component.visibility = "public";
    component.npmPackage = "virtual-ui-kit";

    await component.save();

    return res.status(200).json({
      success: true,
      message: `${componentName} published successfully!`,
      component: componentName,
      package: "virtual-ui-kit",
    });
  } catch (error) {
    console.error("Component publishing failed:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to publish component.",
    });
  }
};


// for getting all created componnts

export const getAllComponents = async (req, res) => {
  try {
    const components = await Component.find()
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    if (!components || components.length === 0) {
      return res.status(404).json({
        message: "Components are not found",
      });
    }

    return res.status(200).json(components);
  } catch (error) {
    console.log("Get All Components Error:", error);

    return res.status(500).json({
      message: "Get All Components Error",
      error: error.message,
    });
  }
};